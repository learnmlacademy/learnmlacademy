"""End-to-end desktop/mobile smoke checks against the locally built Vite site.

Executed in GitHub Actions with real headless Chrome after npm run build.
No third-party API credentials are required.
"""
from __future__ import annotations

import os
import re
import socket
import subprocess
import time
import urllib.request
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait

BASE = "http://127.0.0.1:4173"
PROJECTS = [
    "titanic-survival", "house-price", "credit-card-fraud",
    "customer-segmentation", "retail-forecasting", "movie-recommender",
    "disaster-tweets", "digit-recognizer", "ai-content-creator", "pdf-rag",
    "ai-research-assistant", "model-to-production",
]
ARTIFACTS = Path("browser-quality-evidence")
ARTIFACTS.mkdir(exist_ok=True)


def wait_for_server() -> None:
    for _ in range(45):
        try:
            with socket.create_connection(("127.0.0.1", 4173), timeout=1):
                return
        except OSError:
            time.sleep(1)
    raise AssertionError("Vite preview server did not start on localhost:4173")


def browser(width: int, height: int) -> webdriver.Chrome:
    options = Options()
    options.page_load_strategy = "eager"
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument(f"--window-size={width},{height}")
    options.add_argument("--disable-background-networking")
    options.set_capability("goog:loggingPrefs", {"browser": "ALL"})
    driver = webdriver.Chrome(options=options)
    driver.set_window_size(width, height)
    driver.set_page_load_timeout(35)
    return driver


def check_view(driver: webdriver.Chrome, project_id: str, mobile: bool = False) -> None:
    driver.get(BASE + "/projects/" + project_id)
    WebDriverWait(driver, 20).until(lambda d: len(d.find_elements(By.CSS_SELECTOR, "h1")) >= 1)
    WebDriverWait(driver, 20).until(lambda d: d.find_elements(By.ID, "project-build-checkpoints"))
    # Make the same explicit consent choice as a real visitor before exercising
    # controls that can otherwise be covered by the fixed mobile banner.
    consent = (By.CSS_SELECTOR, "[role='dialog'][aria-label='Analytics preference']")
    decline = (By.XPATH, "//*[@role='dialog' and @aria-label='Analytics preference']//button[normalize-space()='Decline']")
    if driver.find_elements(*consent):
        def decline_analytics(d):
            if d.execute_script("return localStorage.getItem('learnml_analytics_consent_v1')") == "denied":
                return True
            buttons = d.find_elements(*decline)
            if buttons and buttons[0].is_displayed() and buttons[0].is_enabled():
                buttons[0].click()
            return False
        WebDriverWait(driver, 20).until(decline_analytics)
        WebDriverWait(driver, 20).until(lambda d: not any(e.is_displayed() for e in d.find_elements(*consent)))
    assert not driver.find_elements(By.CSS_SELECTOR, "script[data-lma-ga]"), project_id + ": analytics loaded without consent"
    assert driver.find_elements(By.LINK_TEXT, "Download complete source"), project_id + ": source action missing"
    assert driver.find_elements(By.LINK_TEXT, "My build checklist"), project_id + ": navigation missing"
    assert driver.find_elements(By.CSS_SELECTOR, "[role='progressbar']"), project_id + ": accessible progress missing"
    horizontal = driver.execute_script("return document.documentElement.scrollWidth - window.innerWidth")
    # Code blocks scroll inside their own container; the overall page should not.
    assert horizontal < 14, f"{project_id}: page overflows {horizontal}px at {'mobile' if mobile else 'desktop'} width"
    if mobile and project_id in {"retail-forecasting", "disaster-tweets", "digit-recognizer"}:
        driver.save_screenshot(str(ARTIFACTS / (project_id + "-mobile.png")))

    # Exercise the actual React control, not a simulated calculation in the test.
    lab = WebDriverWait(driver, 20).until(
        lambda d: d.find_element(By.CSS_SELECTOR, f'[data-project-interactive="{project_id}"]')
    )
    slider = lab.find_element(By.CSS_SELECTOR, "input[type='range']")
    initial = slider.get_attribute("value")
    live = lab.find_element(By.CSS_SELECTOR, "[aria-live='polite']")
    before = live.text
    slider.send_keys(Keys.END)
    WebDriverWait(driver, 10).until(lambda d: live.text != before)
    driver.execute_script("arguments[0].scrollIntoView({block:'start'})", lab)
    device = "mobile" if mobile else "desktop"
    driver.save_screenshot(str(ARTIFACTS / (project_id + "-interactive-" + device + ".png")))
    reset = lab.find_element(By.XPATH, ".//button[normalize-space()='Reset example']")
    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", reset)
    reset.click()
    WebDriverWait(driver, 10).until(lambda d: slider.get_attribute("value") == initial and live.text == before)
    assert driver.find_elements(By.CSS_SELECTOR, f'[data-project-mastery="{project_id}"]')
    print(f"Interactive browser check PASS: {project_id} {device}")


def check_beginner_journey(driver: webdriver.Chrome, mobile: bool) -> None:
    """Exercise the real first-time learner path and persisted progress."""
    driver.get(BASE + "/")
    driver.execute_script(
        "localStorage.removeItem('learnml_completed_lessons_v1'); "
        "localStorage.removeItem('learnml_last_visited_topic');"
    )
    driver.refresh()
    wait = WebDriverWait(driver, 25)
    journey = (By.CSS_SELECTOR, 'section[aria-labelledby="learning-journey-heading"]')
    wait.until(lambda d: "0 of 167 lessons completed" in d.find_element(*journey).text)
    first, second = curriculum_topic_ids()[:2]
    section = driver.find_element(*journey)
    assert len(section.find_elements(By.CSS_SELECTOR, "details")) == 17
    assert len(section.find_elements(By.CSS_SELECTOR, "details a[href^='/learn/']")) == 167
    start = section.find_element(By.LINK_TEXT, "Begin first lesson")
    assert start.get_attribute("href").endswith("/learn/" + first)
    driver.save_screenshot(str(ARTIFACTS / ("homepage-mobile.png" if mobile else "homepage-desktop.png")))
    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", start)
    start.click()
    wait.until(lambda d: d.current_url.endswith("/learn/" + first))
    complete = wait.until(lambda d: d.find_element(By.XPATH, "//button[normalize-space()='Mark Lesson as Complete']"))
    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", complete)
    complete.click()
    wait.until(lambda d: first in (d.execute_script(
        "return JSON.parse(localStorage.getItem('learnml_completed_lessons_v1') || '[]')"
    )))
    next_links = driver.find_elements(By.CSS_SELECTOR, f"a[href='/learn/{second}']")
    assert next_links, "First lesson does not link to the second curriculum lesson"
    driver.get(BASE + "/")
    wait.until(lambda d: "1 of 167 lessons completed" in d.find_element(*journey).text)
    next_link = driver.find_element(*journey).find_element(By.LINK_TEXT, "Next incomplete lesson")
    assert next_link.get_attribute("href").endswith("/learn/" + second)
    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", next_link)
    next_link.click()
    wait.until(lambda d: d.current_url.endswith("/learn/" + second))
    wait.until(lambda d: any(
        article.is_displayed() and len(article.text.strip()) > 100
        for article in d.find_elements(By.CSS_SELECTOR, '[data-lesson-body="true"]')
    ))
    driver.execute_script(
        "localStorage.removeItem('learnml_completed_lessons_v1'); "
        "localStorage.removeItem('learnml_last_visited_topic');"
    )
    print("Beginner homepage, all curriculum links, completion and next-lesson navigation PASS:", "mobile" if mobile else "desktop")


def check_returning_learner_hydration(driver: webdriver.Chrome) -> None:
    """SSR HTML must hydrate without React recovery for visitors with saved state."""
    driver.get(BASE + "/")
    driver.execute_script(
        "localStorage.setItem('learnml_completed_lessons_v1', "
        "JSON.stringify(['train-test-split'])); "
        "localStorage.setItem('learnml_last_visited_topic', 'train-test-split'); "
        "localStorage.setItem('learnml_analytics_consent_v1', 'denied');"
    )
    # Detect even a short replacement of the HTML during progress restoration.
    probe = driver.execute_cdp_cmd("Page.addScriptToEvaluateOnNewDocument", {"source": """
        window.sawRouteFallback = false;
        const observer = new MutationObserver(() => {
            if (document.querySelector('[aria-label="Loading page"]')) {
                window.sawRouteFallback = true;
            }
        });
        observer.observe(document, {childList: true, subtree: true});
    """})
    try:
        driver.get(BASE + "/learn/train-test-split")
    finally:
        driver.execute_cdp_cmd("Page.removeScriptToEvaluateOnNewDocument", {"identifier": probe["identifier"]})
    WebDriverWait(driver, 20).until(lambda d: d.execute_script("""
        return [...document.querySelectorAll('main header button')].some(
            button => button.textContent.trim() === 'Completed'
        )
    """), "Saved lesson completion did not return")
    assert driver.execute_script("return window.sawRouteFallback === false"), (
        "Restoring progress replaced prerendered content with a route fallback"
    )
    WebDriverWait(driver, 25).until(
        lambda d: d.find_elements(By.CSS_SELECTOR, "[data-lesson-body='true']")
    )
    WebDriverWait(driver, 10).until(
        lambda d: bool(d.execute_script(
            "return document.querySelector('main')?.textContent?.includes('Train Test Split')"
        ))
    )
    assert not driver.find_elements(By.CSS_SELECTOR, "script[data-lma-ga]"), (
        "Declined analytics must never fetch the GA script"
    )
    assert driver.find_elements(By.CSS_SELECTOR, "[role='progressbar'][aria-label='Lesson reading progress']"), (
        "Lesson progress indicator lacks its accessible name"
    )
    issues = [
        item["message"] for item in driver.get_log("browser")
        if "Minified React error" in item["message"] or "Hydration failed" in item["message"]
    ]
    assert not issues, "React hydration error for returning learner: " + " | ".join(issues)


def curriculum_topic_ids() -> list[str]:
    source = Path("src/data/curriculum.ts").read_text(encoding="utf-8")
    categories = re.finditer(
        r'\{\s*id:\s*"[^"]+",\s*title:\s*"[^"]+",\s*subtopics:\s*\[([\s\S]*?)\n\s*\],\s*\}',
        source,
    )
    ids: list[str] = []
    for category in categories:
        ids.extend(re.findall(r'\{\s*id:\s*"([^"]+)"', category.group(1)))
    if len(ids) != 167 or len(set(ids)) != 167:
        raise AssertionError(f"Expected 167 unique lesson IDs from curriculum; found {len(ids)} / {len(set(ids))}")
    return ids


def check_discovery(driver: webdriver.Chrome) -> None:
    """Check actual in-app transitions, including stale article tags and hash focus."""
    site = "https://www.learnmlacademy.com"
    wait = WebDriverWait(driver, 20)
    driver.get(BASE + "/learn/apriori")
    wait.until(lambda d: d.execute_script("return document.activeElement?.id === 'main-scroll'"))
    driver.execute_script("window.discoveryTest = true")

    def follow(selector: str, path: str) -> None:
        link = wait.until(lambda d: d.find_element(By.CSS_SELECTOR, selector))
        driver.execute_script("arguments[0].click()", link)
        wait.until(lambda d: d.execute_script("""
          return location.pathname === arguments[0] &&
            document.querySelector('link[rel=canonical]')?.href === arguments[1] &&
            document.querySelector('meta[property="og:url"]')?.content === arguments[1] &&
            document.querySelector('meta[property="og:title"]')?.content === document.title &&
            document.querySelector('meta[name=description]')?.content ===
              document.querySelector('meta[name="twitter:description"]')?.content
        """, path, site + path))
        assert driver.execute_script("return !!window.discoveryTest"), "Expected client-side navigation"

    follow('[data-study-path] a[href="/projects/customer-segmentation"]', "/projects/customer-segmentation")
    assert driver.execute_script("""
      return JSON.parse(document.querySelector('#schema-topic').textContent)['@graph'][0].url === arguments[0]
        && document.querySelector('meta[property="og:image"]').content.includes('/project-handbooks/')
    """, site + "/projects/customer-segmentation")
    follow('[data-study-path] a[href="/learn/apriori"]', "/learn/apriori")
    wait.until(lambda d: d.find_elements(By.CSS_SELECTOR, 'nav[aria-label="Breadcrumb"] a[href*="#module-"]'))
    follow('nav[aria-label="Breadcrumb"] a[href*="#module-"]', "/curriculum")
    wait.until(lambda d: d.execute_script("""
      return location.hash === '#module-unsupervised-learning'
        && document.activeElement?.id === location.hash.slice(1)
        && document.activeElement.getBoundingClientRect().top < window.innerHeight
    """))
    assert not driver.find_elements(By.CSS_SELECTOR, '#schema-topic, meta[property="article:section"]')
    assert driver.execute_script("""
      const main = document.querySelector('main');
      return main.scrollWidth <= main.clientWidth + 1
    """), "Curriculum overflows on small screens"
    print("Discovery navigation, canonical, structured data and module focus PASS")


def check_lesson_shortcuts(driver: webdriver.Chrome) -> None:
    """A shared shortcut must still focus its section after a full reload."""
    wait = WebDriverWait(driver, 20)
    for topic in ("scikit-learn-essentials", "apriori", "interview-preparation-strategy"):
        path = "/learn/" + topic
        driver.get(BASE + path)
        wait.until(lambda d: d.execute_script("return document.activeElement?.id === 'main-scroll'"))
        links = driver.find_elements(By.CSS_SELECTOR, "a[data-lesson-shortcut]")
        assert len(links) == 3 and len({link.get_attribute("href") for link in links}) == 3
        fragment = links[-1].get_attribute("href").split("#")[1]

        def at_section(d):
            return d.execute_script("""
                const heading = document.getElementById(arguments[0]);
                const box = heading?.getBoundingClientRect();
                return heading?.tagName === 'H2' && heading === document.activeElement &&
                    location.hash === '#' + heading.id && box.top >= 0 && box.top < innerHeight &&
                    document.querySelector('link[rel=canonical]').href === arguments[1];
            """, fragment, "https://www.learnmlacademy.com" + path)

        driver.execute_script("arguments[0].click()", links[-1])
        wait.until(at_section, topic + " shortcut failed")
        driver.refresh()
        wait.until(at_section, topic + " shared section failed on reload")
    print("Lesson section links, keyboard focus and canonicals PASS")


def check_deferred_plot(driver: webdriver.Chrome) -> None:
    """Bring the plot into view after hydration and require a visible chart."""
    wait = WebDriverWait(driver, 20)
    wait.until(lambda d: d.execute_script("""
        const slot = document.querySelector('[data-deferred-chart]');
        if (!slot || document.activeElement?.id !== 'main-scroll') return false;
        slot.scrollIntoView({block: 'center'});
        return true;
    """))
    wait.until(lambda d: d.execute_script("""
        const svg = document.querySelector('[data-deferred-chart] svg.recharts-surface');
        const box = svg?.getBoundingClientRect();
        return box && box.width > 0 && box.height > 0 &&
            box.top < window.innerHeight && box.bottom > 0;
    """), "Generative AI interactive chart did not render in the viewport")


def check_lesson_videos(driver: webdriver.Chrome) -> None:
    """Check part selection independently of YouTube network availability."""
    wait = WebDriverWait(driver, 20)
    driver.get(BASE + "/learn/eda")
    wait.until(lambda d: d.execute_script("return document.activeElement?.id === 'main-scroll'"))
    poster = (By.CSS_SELECTOR, '[data-video-poster="HQL5b7hrgos"] img')
    preview = wait.until(lambda d: d.find_element(*poster))
    wait.until(lambda d: d.execute_script("return arguments[0].naturalWidth > 0", preview))
    assert preview.is_displayed() and preview.size["height"] >= 200
    stage = driver.find_element(By.ID, "lesson-player")
    height = stage.size["height"]
    buttons = driver.find_elements(By.CSS_SELECTOR, "[data-video-part]")
    frame = (By.CSS_SELECTOR, "#lesson-player iframe")
    assert len(buttons) == 3 and not driver.find_elements(*frame)
    for i, video in enumerate(["HQL5b7hrgos", "IsONalBVT2s", "YHARVoLYP48"]):
        button = buttons[i]
        assert button.accessible_name.startswith(f"Play Part {i + 1} "), repr(button.accessible_name)
        target = button if i else driver.find_element(By.CSS_SELECTOR, "[data-video-poster]")
        driver.execute_script("arguments[0].scrollIntoView({block:'center'})", target)
        target.click()
        wait.until(lambda d: button.get_attribute("aria-expanded") == "true")
        assert stage.size["height"] == height
        players = driver.find_elements(*frame)
        assert len(players) == 1
        assert players[0].get_attribute("src").startswith("https://www.youtube-nocookie.com/embed/" + video + "?")
        assert f"Part {i + 1}" in players[0].get_attribute("title")
    buttons[-1].send_keys(Keys.ENTER)
    wait.until(lambda d: not d.find_elements(*frame))
    assert driver.find_element(*poster).is_displayed()
    print("Lesson video preview, selection, replacement and close PASS")


def check_lesson_loading(driver: webdriver.Chrome) -> None:
    """Verify chart loading, quiz isolation and in-app lesson changes."""
    wait = WebDriverWait(driver, 20)
    driver.get(BASE + "/learn/generative-ai-intro")
    wait.until(lambda d: d.execute_script("""
        return document.querySelector('[data-deferred-chart]') &&
          document.querySelector('#knowledge-check-generative-ai-intro') &&
          performance.getEntriesByType('resource').some(entry =>
          entry.name.includes('_virtual_quiz-generative-ai-intro-'))
    """))
    assert driver.execute_script(r"""
        const files = performance.getEntriesByType('resource').map(entry => entry.name);
        return files.filter(url => url.includes('_virtual_quiz-')).length === 1 &&
          !files.some(url => /\/(chartParts|CartesianChart|agenticTutorialLabs|llmTutorialLabs)-/.test(url))
    """), "Unrelated data or offscreen plots loaded on lesson entry"
    check_deferred_plot(driver)
    driver.execute_script("""
        window.lessonTest = true;
        document.querySelector('a[href="/learn/generative-vs-discriminative"]').click()
    """)
    wait.until(lambda d: d.find_elements(By.ID, "knowledge-check-generative-vs-discriminative"))
    assert driver.execute_script("return !!window.lessonTest"), "Lesson navigation reloaded the document"
    driver.execute_script("document.querySelector('[data-knowledge-check] input[type=radio]').click()")
    wait.until(lambda d: d.find_elements(By.CSS_SELECTOR, '[data-knowledge-check] button[type=submit]:enabled'))
    driver.execute_script("document.querySelector('[data-knowledge-check] button[type=submit]').click()")
    wait.until(lambda d: d.find_elements(By.CSS_SELECTOR, '[id^=quiz-result-generative-vs-discriminative-]'))
    print("Lesson-specific quizzes, deferred plot and interactive answer feedback PASS")


def check_lesson(driver: webdriver.Chrome, topic_id: str) -> None:
    url = BASE + "/learn/" + topic_id
    driver.get(url)
    WebDriverWait(driver, 25).until(lambda d: len(d.find_elements(By.CSS_SELECTOR, "h1")) >= 1)
    # Re-query the live DOM on each poll: the page may finish hydrating and
    # replace a server-rendered article node while the test is waiting.
    WebDriverWait(driver, 25).until(
        lambda d: d.execute_script(
            """return document.querySelector('article[data-lesson-body="true"]')?.textContent?.trim().length > 200"""
        )
    )
    title = driver.execute_script("return document.title || ''").strip()
    description = driver.execute_script("return document.querySelector('meta[name=description]')?.content || ''").strip()
    canonical = driver.execute_script("return document.querySelector('link[rel=canonical]')?.href || ''").strip()
    assert len(title) >= 12, topic_id + ": missing page title"
    assert len(description) >= 50, topic_id + ": missing/short meta description"
    assert canonical.startswith("https://www.learnmlacademy.com/"), topic_id + ": missing canonical"
    horizontal = driver.execute_script("return document.documentElement.scrollWidth - window.innerWidth")
    assert horizontal < 14, f"{topic_id}: page overflows {horizontal}px at mobile width"
    browser_errors = [
        item["message"] for item in driver.get_log("browser")
        if "Minified React error" in item["message"]
        or "Hydration failed" in item["message"]
        or "Uncaught TypeError" in item["message"]
        or "Uncaught ReferenceError" in item["message"]
    ]
    assert not browser_errors, topic_id + ": JavaScript/hydration errors: " + " | ".join(browser_errors[:3])
    if topic_id == "generative-ai-intro":
        check_deferred_plot(driver)
        assert driver.find_elements(By.CSS_SELECTOR, "svg.recharts-surface"), (
            "Generative AI interactive charts did not render after changing chunk strategy"
        )


def check_python_pilot(driver: webdriver.Chrome, slug: str, expected: str, plot: bool = False, runner_index: int | str = 0) -> None:
    """Wait for React hydration before a real click; require genuine worker output."""
    from selenium.common.exceptions import TimeoutException

    driver.get(BASE + "/learn/" + slug)
    ready_selector = '[data-python-runner][data-python-ready="true"]'
    def selected_runner(d):
        runners = d.find_elements(By.CSS_SELECTOR, ready_selector)
        if isinstance(runner_index, str):
            matches = [r for r in runners if any(p.text.strip() == runner_index for p in r.find_elements(By.CSS_SELECTOR, 'p'))]
            assert len(matches) <= 1, f'{slug}: duplicate runner title {runner_index!r}'
            return matches[0] if matches else None
        return runners[runner_index] if len(runners) > runner_index else None

    def ready_button(d):
        runner = selected_runner(d)
        if runner is None:
            return False
        buttons = runner.find_elements(By.XPATH, ".//button[normalize-space()='Run Code']")
        return buttons[0] if buttons and buttons[0].is_enabled() and buttons[0].is_displayed() else False

    # Use a native click after the effect-driven readiness flag, not a click
    # on inert prerendered HTML. Analytics consent has already been declined.
    try:
        button = WebDriverWait(driver, 30).until(ready_button)
    except TimeoutException as error:
        states = driver.execute_script("""
            return Array.from(document.querySelectorAll('[data-python-runner]')).map(r => ({
                ready: r.dataset.pythonReady,
                hidden: !!r.closest('[hidden]'),
                buttons: Array.from(r.querySelectorAll('button')).map(b => b.textContent.trim())
            }));
        """)
        raise AssertionError(f"{slug}: Python runner {runner_index} not visible/ready; states={states}; browser={driver.get_log('browser')[-10:]}") from error
    runner = selected_runner(driver)
    assert runner is not None, f'{slug}: selected Python runner disappeared'
    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", button)
    button.click()
    try:
        output = WebDriverWait(driver, 150).until(
            lambda d: runner.find_elements(By.CSS_SELECTOR, "[data-python-output]") and
            runner.find_element(By.CSS_SELECTOR, "[data-python-output]")
        )
    except TimeoutException as error:
        state = driver.execute_script("return document.querySelector('[data-python-runner]')?.innerText")
        raise AssertionError(f"{slug}: Python output missing; runner={state}; browser={driver.get_log('browser')[-10:]}") from error
    assert not output.find_elements(By.CSS_SELECTOR, "[data-python-error]"), output.text
    assert expected in output.text, f"{slug}: {output.text}"
    if plot:
        assert output.find_elements(By.CSS_SELECTOR, 'img[src^="data:image/png;base64,"]'), "Missing matplotlib plot"
    if slug == "hierarchical":
        assert len(output.find_elements(By.CSS_SELECTOR, 'img[src^="data:image/png;base64,"]')) == 2
        assert "Silhouette score: 0.892" in output.text
    if slug == "dbscan":
        assert "Noise points: 2" in output.text
    if slug == "tsne":
        assert "Original shape: (300, 64)" in output.text
        assert "Final KL divergence:" in output.text
    if slug == "what-is-ml":
        assert "Predicted result: passed" in output.text
    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", output)
    driver.save_screenshot(str(ARTIFACTS / ("python-" + slug + (f"-{runner_index}" if runner_index else "") + ".png")))
    print(f"Actual browser Python PASS: {slug}")


def check_parameterized_python(driver: webdriver.Chrome) -> None:
    """Exercise genuine Python with the original parameters, changed controls and reset."""
    from selenium.webdriver.support.ui import Select

    cases = [
        ("linear-regression", "Target True Slope: 3.5", "true_slope", "Target True Slope: 5.5", None),
        ("logistic-regression", "Accuracy: 0.9825", "test_size", "228", None),
        ("knn", "Nearest Neighbors K = 3", "weights", "Weighting Scheme: distance", "distance"),
        ("decision-trees", "Splitting Criterion: gini", "criterion", "Splitting Criterion: entropy", "entropy"),
        ("gradient-descent", "Final MSE Loss: 0.001074", "learning_rate", "Final MSE Loss: 0.000000", None),
    ]
    for slug, original, param, changed, choice in cases:
        driver.get(BASE + "/learn/" + slug)
        runner = WebDriverWait(driver, 30).until(
            lambda d: d.find_element(By.CSS_SELECTOR, '[data-parameterized-python="true"][data-python-ready="true"]')
        )
        def run_example():
            button = runner.find_element(By.XPATH, ".//button[normalize-space()='Run Code']")
            driver.execute_script("arguments[0].scrollIntoView({block:'center'})", button)
            button.click()
            output = WebDriverWait(driver, 150).until(
                lambda d: d.find_element(By.CSS_SELECTOR, '[data-parameterized-output="true"]')
            )
            assert not output.find_elements(By.CSS_SELECTOR, "[data-python-error]"), output.text
            return output

        output = run_example()
        assert original in output.text, f"{slug}: {output.text}"
        control = runner.find_element(By.CSS_SELECTOR, f'[id$="-{param}"]')
        driver.execute_script("arguments[0].scrollIntoView({block:'center'})", control)
        if choice is None:
            control.send_keys(Keys.END)
        else:
            Select(control).select_by_value(choice)
        WebDriverWait(driver, 10).until(lambda d: not d.find_elements(By.CSS_SELECTOR, '[data-parameterized-output="true"]'))
        output = run_example()
        assert changed in output.text, f"{slug}: changed parameter output mismatch: {output.text}"
        driver.execute_script("arguments[0].scrollIntoView({block:'center'})", output)
        driver.save_screenshot(str(ARTIFACTS / ("parameterized-python-" + slug + ".png")))
        reset = runner.find_element(By.CSS_SELECTOR, '[title="Reset to default code"]')
        driver.execute_script("arguments[0].scrollIntoView({block:'center'})", reset)
        reset.click()
        WebDriverWait(driver, 10).until(lambda d: not d.find_elements(By.CSS_SELECTOR, '[data-parameterized-output="true"]'))
        assert original in run_example().text, f"{slug}: reset did not restore original execution"
        print(f"Actual parameterized Python PASS: {slug}, changed input, reset")


def check_starter_source_parity() -> None:
    """Verify published archives without rebuilding or modifying any protected files."""
    import hashlib
    import json
    import runpy
    import zipfile

    policy = runpy.run_path("scripts/build-project-starters.py")
    directories = policy["PROJECT_DIRS"]
    allowed = policy["allowed"]
    manifest = json.loads(Path("public/project-starters/manifest.json").read_text(encoding="utf-8"))
    assert len(manifest) == len(PROJECTS)
    assert {entry["project"] for entry in manifest} == set(PROJECTS) == set(directories)
    for entry in manifest:
        slug = entry["project"]
        directory = directories[slug]
        assert entry["source_dir"] == directory, slug + ": source directory mismatch"
        source = Path("projects") / directory
        expected = {
            directory + "/" + file.relative_to(source).as_posix(): file
            for file in source.rglob("*")
            if file.is_file() and allowed(file, file.relative_to(source))
        }
        assert "README.md" in {file.relative_to(source).as_posix() for file in expected.values()}
        url = BASE + "/project-starters/" + slug + ".zip"
        with urllib.request.urlopen(url, timeout=30) as response:
            data = response.read(2_000_001)
            assert response.status == 200
        assert len(data) <= 2_000_000, slug + ": oversized archive"
        assert len(data) == entry["bytes"], slug + ": published size mismatch"
        assert hashlib.sha256(data).hexdigest() == entry["sha256"], slug + ": published SHA-256 mismatch"
        from io import BytesIO
        with zipfile.ZipFile(BytesIO(data)) as archive:
            names = archive.namelist()
            guide = directory + "/START_HERE.txt"
            assert len(names) == len(set(names)), slug + ": duplicate archive entries"
            assert set(names) == set(expected) | {guide}, slug + ": missing or unexpected archive entries"
            assert entry["source_files"] == len(expected), slug + ": source count mismatch"
            assert archive.testzip() is None, slug + ": corrupt archive"
            assert ("https://www.learnmlacademy.com/projects/" + slug) in archive.read(guide).decode("utf-8")
            for name, file in expected.items():
                assert archive.read(name) == file.read_bytes(), slug + ": stale archived source: " + name
        print(f"Starter ZIP source parity PASS: {slug} ({len(expected)} files)")


def check_learner_backup_and_feedback(driver: webdriver.Chrome) -> None:
    import json
    import tempfile
    from selenium.common.exceptions import StaleElementReferenceException

    # Prerendered DOM nodes may be replaced during hydration. Retry only
    # detached-element references, while still requiring the real UI results.
    def wait(seconds):
        return WebDriverWait(driver, seconds, ignored_exceptions=(StaleElementReferenceException,))

    driver.get(BASE + "/curriculum")
    driver.execute_script("localStorage.setItem('learnml_completed_lessons_v1', JSON.stringify(['what-is-ml']))")
    driver.refresh()
    def upload_backup(d, file):
        d.find_element(By.CSS_SELECTOR, '[data-lesson-progress-backup] input[type="file"]').send_keys(str(file.resolve()))
        return True
    with tempfile.TemporaryDirectory() as folder:
        valid = Path(folder) / "progress.json"
        valid.write_text(json.dumps({"version": 1, "completedLessonIds": ["types-of-ml", "unknown-lesson"]}))
        invalid = Path(folder) / "invalid.json"
        invalid.write_text('{"version": 9, "completedLessonIds": []}')
        wait(20).until(lambda d: upload_backup(d, valid))
        wait(15).until(lambda d: "Merged 1 recognized" in d.find_element(By.CSS_SELECTOR, "[data-lesson-progress-backup]").text)
        stored = driver.execute_script("return JSON.parse(localStorage.getItem('learnml_completed_lessons_v1'))")
        assert set(stored) == {"what-is-ml", "types-of-ml"}, stored
        wait(20).until(lambda d: upload_backup(d, invalid))
        wait(15).until(lambda d: "Existing progress is unchanged" in d.find_element(By.CSS_SELECTOR, "[data-lesson-progress-backup]").text)
        assert set(driver.execute_script("return JSON.parse(localStorage.getItem('learnml_completed_lessons_v1'))")) == set(stored)
    driver.get(BASE + "/learn/what-is-ml")
    # Prerendered nodes can be replaced during React hydration. Re-locate
    # the button on each poll rather than retaining a detached DOM reference.
    def click_vote(d):
        vote = d.find_element(By.CSS_SELECTOR, '[aria-label="Yes, this tutorial was helpful"]')
        d.execute_script("arguments[0].scrollIntoView({block:'center'})", vote)
        if not vote.is_displayed() or not vote.is_enabled():
            return False
        vote.click()
        return True

    wait(20).until(click_vote)
    wait(15).until(lambda d: d.execute_script("return localStorage.getItem('lma-feedback-what-is-ml')") == "yes")
    driver.refresh()
    wait(15).until(lambda d: "Vote saved on this device" in d.find_element(By.CSS_SELECTOR, '[aria-label="Tutorial feedback"]').text)
    assert driver.execute_script("return localStorage.getItem('lma-feedback-what-is-ml')") == "yes"
    driver.execute_script("localStorage.removeItem('lma-feedback-what-is-ml'); localStorage.removeItem('learnml_completed_lessons_v1')")
    print("Learner backup merge, invalid backup rejection and persistent feedback PASS.")


def main() -> None:
    server = subprocess.Popen(
        ["npm", "run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.STDOUT,
    )
    try:
        wait_for_server()
        with urllib.request.urlopen(BASE + "/projects", timeout=15) as response:
            assert response.status == 200
            site_policy = response.headers.get("Content-Security-Policy", "")
            assert "script-src 'self' https://www.googletagmanager.com;" in site_policy
            assert "worker-src 'self'" in site_policy and "wasm-unsafe-eval" not in site_policy
        with urllib.request.urlopen(BASE + "/python-worker.js", timeout=15) as response:
            assert response.status == 200
            policy = response.headers.get("Content-Security-Policy", "")
            assert "default-src 'none'" in policy and "connect-src https://cdn.jsdelivr.net" in policy
            assert b"PYODIDE_BASE_URL" in response.read()
        check_starter_source_parity()
        for project in PROJECTS:
            with urllib.request.urlopen(BASE + "/project-starters/" + project + ".zip", timeout=15) as response:
                magic = response.read(4)
                assert response.status == 200 and magic == bytes([80, 75, 3, 4]), project + ": ZIP missing or corrupt"

        for width, height, mobile in [(1440, 900, False), (390, 844, True)]:
            driver = browser(width, height)
            try:
                driver.get(BASE + "/projects")
                WebDriverWait(driver, 20).until(lambda d: len(d.find_elements(By.LINK_TEXT, "Start the handbook")) == 12)
                if not mobile:
                    driver.save_screenshot(str(ARTIFACTS / "projects-desktop.png"))
                for project in PROJECTS:
                    check_view(driver, project, mobile=mobile)
                check_beginner_journey(driver, mobile)
                check_discovery(driver)
                check_lesson_shortcuts(driver)
                check_lesson_videos(driver)
                check_lesson_loading(driver)
                if mobile:
                    lesson_ids = curriculum_topic_ids()
                    for index, topic_id in enumerate(lesson_ids, start=1):
                        check_lesson(driver, topic_id)
                    print(f"Lesson browser QA PASS: {len(lesson_ids)} curriculum routes at 390px; title/description/canonical, rendered content, no horizontal overflow or React hydration errors.")
                if not mobile:
                    check_parameterized_python(driver)
                    for slug, expected in [
                        ("hierarchical", "Cluster sizes: [40 40 40]"),
                        ("dbscan", "Clusters: 2"),
                        ("tsne", "t-SNE shape: (300, 2)"),
                    ]:
                        check_python_pilot(driver, slug, expected, True)
                check_returning_learner_hydration(driver)
                if not mobile:
                    check_learner_backup_and_feedback(driver)
                if not mobile:
                    for slug, expected, plot in [
                        ("what-is-ml", "Learned decision threshold: 4.0", False),
                        ("kmeans", "Number of clusters: 3", True),
                        ("confusion-matrix", "TN=3, FP=1, FN=1, TP=5", True),
                        ("roc-auc", "AUC Score: 0.998", True),
                        ("train-test-split", "Test accuracy: 0.967", False),
                        ("pca", "Cumulative explained variance: 0.9581", True),
                        ("ridge-regression", "Ridge Regression Weights:  [2.7  1.14 6.85]", False),
                        ("lasso-regression", "Coefficients: [7.578", False),
                        ("polynomial-regression", "Polynomial Regression Prediction: [88.20]", True),
                        ("naive-bayes", "Accuracy: 100.00%", False),
                        ("svm", "Test accuracy: 98.25%", False),
                    ]:
                        check_python_pilot(driver, slug, expected, plot)
                    for slug, expected in [
                        ("bagging", "Bagging accuracy: 0.824"),
                        ("random-forest", "Test accuracy: 0.90"),
                        ("boosting", "Test accuracy: 95.61%"),
                        ("adaboost", "Test accuracy: 0.847"),
                        ("gradient-boosting", "R2: 0.482"),
                        ("handling-missing-data", "52666.666667"),
                        ("feature-scaling", "0.52380952"),
                        ("encoding-categorical", "[1 0 1 1]"),
                        ("feature-selection", "Selected training shape: (160, 5)"),
                    ]:
                        check_python_pilot(driver, slug, expected, False)
                    for slug, expected, plot, runner_index in [
                        ("feature-engineering", "400.0", False, 3),
                        ("feature-engineering", "41-100", False, 4),
                        ("feature-engineering", "13.815512", False, 5),
                        ("feature-engineering", "Is_Weekend", False, 6),
                        ("data-visualization", "ACTUAL PYTHON OUTPUT", True, 0),
                        ("data-visualization", "ACTUAL PYTHON OUTPUT", True, 1),
                        ("eda", "Mean: 70.8", True, 0),
                        ("eda", "Pearson correlation: 0.9924", True, 1),
                        ("eda", "Correlation matrix shape: (4, 4)", True, 2),
                        ("feature-scaling", "-1.34164079", False, 1),
                        ("feature-scaling", "1245.875", False, 2),
                        ("feature-scaling", "[[0.6 0.8]]", False, 3),
                        ("feature-scaling", "[0 1]", False, 4),
                        ("encoding-categorical", "Scikit-Learn OneHotEncoder:", False, 1),
                        ("encoding-categorical", "[2.]", False, 2),
                        ("encoding-categorical", "[3 2 3 1 3 2]", False, 4),
                        ("encoding-categorical", "(5, 1)", False, 5),
                        ("feature-selection", "[5 1]]", False, 1),
                        ("feature-selection", "New shape: (100, 5)", False, 2),
                        ("feature-selection", "Compressed Shape: (8, 2)", False, 3),
                        ("feature-engineering", "'learning' 'love' 'machine'", False, 7),
                        ("regression-intro", "Random Forest RMSE: 3.24", False, 0),
                        ("classification-intro", "Predicted class: Pass", False, 0),
                        ("naive-bayes", "Prediction for 'free money now': spam", False, 1),
                        ("bias-variance", "2 0.04 0.06", True, 0),
                        ("cross-validation", "Mean accuracy: 0.953", False, 0),
                        ("overfitting-underfitting", "test MSE = 0.022", False, 0),
                        ("hyperparameter-tuning", "Candidates evaluated: 4", False, 0),
                        ("handling-missing-data", "Median imputation", False, 1),
                        ("encoding-categorical", "Unknown category: True", False, 3),
                        ("feature-engineering", "25.666667", False, 0),
                        ("feature-engineering", "Blue", False, 1),
                        ("feature-engineering", "Held-out salary: [[0.0]]", False, 2),
                        ("cost-functions", "Log Loss: 1.3562", False, 0),
                        ("grid-random-search", "Random candidates: 4", False, 0),
                        ("association-rules", "Beer -> Diapers: support=0.375, confidence=1.000, lift=2.000", False, 0),
                        ("apriori", "Frequent itemsets: 6", False, 0),
                        ("gradient-descent", "Stuck at local min x = 1.13", False, 0),
                        ("gradient-descent", "Step: 0.2705, Grad: 0.2646", False, 1),
                        ("gradient-descent", "Layer 1 Gradient: 0.00098", False, 2),
                        ("gradient-descent", "Clipped Gradient safe: 5.0", False, 3),
                        ("moving-average", "Next-period 3-value forecast: 60.0", False, 0),
                        ("forecasting-basics", "MAE=9.60 RMSE=9.60", False, 0),
                        ("forecasting-basics", "MAPE: 2.43%", False, 1),
                        ("forecasting-basics", "validation=[10, 11]", False, 2),
                        ("forecasting-basics", "Train rows: 60 | Test rows: 12", False, 3),
                        ("online-learning", "[30.]", False, 0),
                        ("online-learning", "Streamed samples: 1000", False, 1),
                        ("semi-supervised", "Test accuracy: 0.889", False, 0),
                        ("multi-armed-bandits", "Total reward: 673 / 1000 rounds", False, 0),
                        ("multi-armed-bandits", "Total reward: 705", False, 1),
                        ("exponential-smoothing", "SES next forecast: 113.58", False, 0),
                        ("exponential-smoothing", "Holt next 3: [168.18, 176.78, 185.38]", False, 1),
                        ("exponential-smoothing", "Holt-Winters next 3: [182.0, 186.5, 192.0]", False, 2),
                        ("arima", "MA forecast: 18.0", False, 0),
                        ("arima", "Held-out forecasts: [115.5, 115.75]", False, 1),
                        ("reinforcement-learning-intro", "Q-learning target: 5.0", False, 0),
                        ("reinforcement-learning-adv", "Updated Q-value: 11.3", False, 0),
                        ("reinforcement-learning-adv", "Steps: 8", False, 1),
                        ("neural-networks", "0.60825903", False, 0),
                        ("neural-networks", "Estimated pass chance: 67%", False, 1),
                        ("activation-functions", "[0.659 0.242 0.099]", False, 0),
                        ("loss-functions-deep-learning", "0.375 0.5", False, "Calculate regression and binary classification losses"),
                        ("loss-functions-deep-learning", "1000 0 1000.0", False, "Test stable binary cross-entropy"),
                        ("backpropagation", "New loss: 0.5", False, 0),
                        ("deep-learning-optimizers", "Step 2: SGD=3.750, momentum=3.615", False, 0),
                        ("deep-learning-optimizers", "AdamW weight: 3.896", False, 1),
                        ("deep-learning-optimizers", "Final loss: 0.000053", False, 2),
                        ("weight-initialization", "He normal std: 0.707", False, 0),
                        ("weight-initialization", "Scaled and shifted: [-2.183, -0.394, 1.394, 3.183]", False, 1),
                        ("weight-initialization", "Layer row means: [0.0, 0.0, 0.0]", False, 2),
                        ("deep-learning-regularization", "L2 penalty: 0.25, total: 0.85", False, 0),
                        ("deep-learning-regularization", "Training output: [2.67, 0.0, 8.0, 10.67]", False, 1),
                        ("deep-learning-regularization", "Smoothed target: [0.925, 0.025, 0.025, 0.025]", False, 2),
                        ("cnn", "Feature map: [[3, 3, 0], [2, 1, -1], [1, -1, -2]]", False, 0),
                        ("cnn", "Max pool: [[7, 6], [8, 9]]", False, 1),
                        ("cnn", "Convolution parameters: 1792", False, 2),
                        ("cnn-architectures-resnet", "With bottleneck: 15360", False, 0),
                        ("cnn-architectures-resnet", "After ReLU: [2.5, 0]", False, 1),
                        ("rnn-lstm", "Time 2: hidden state = 0.551", False, 0),
                        ("rnn-lstm", "New hidden state: 0.394", False, 1),
                        ("rnn-lstm", "Update gate 0.75: hidden state = 0.50", False, 2),
                        ("attention-transformers-deep-learning", "Context vector: [7.358, 3.981]", False, 0),
                        ("transformers-deep-learning", "Future weights zero: True", False, 0),
                        ("transformers-deep-learning", "Features per head: 32", False, 1),
                        ("autoencoders", "Reconstruction MSE: 0.02", False, 0),
                        ("autoencoders", "Held-out reconstruction: [[1.5, 1.5]]", False, 1),
                        ("autoencoders", "KL divergence: 0.168", False, 2),
                        ("vision-transformers", "Token sequence shape: (5, 2)", False, 0),
                        ("vision-transformers", "Context: [1.203, 0.797]", False, 1),
                        ("vision-transformers", "Patch 8: 784 patches, 614656 scores, 785 tokens with CLS", False, 2),
                        ("graph-neural-networks", "Updated B: 2.433", False, 0),
                        ("graph-neural-networks", "Degrees with self-loops: [2, 3, 2]", False, 1),
                        ("graph-neural-networks", "Step 50: spread = 0.000", False, 2),
                        ("state-space-models", "State=0.6500, output=0.7500", False, 0),
                        ("state-space-models", "Outputs agree: True", False, 1),
                        ("state-space-models", "Final selected state: 1.055", False, 2),
                        ("object-detection", "Box IoU: 0.231", False, 0),
                        ("object-detection", "Kept IDs: [\'A\', \'C\', \'D\']", False, 1),
                        ("object-detection", "Dice: 0.800", False, 2),
                        ("object-detection", "Grad-CAM: [[0.5, 0.75], [0.0, 0.25]]", False, 3),
                        ("transfer-learning", "Head-to-backbone update ratio: 100", False, 0),
                        ("transfer-learning", "Prediction for x=4: 8.000", False, 1),
                        ("self-supervised-few-shot-learning", "Contrastive loss: 0.408", False, 0),
                        ("self-supervised-few-shot-learning", "Predicted class: 1", False, 1),
                        ("data-augmentation-deep-learning", "Flipped mask: [[1, 0, 0], [1, 0, 0]]", False, 0),
                        ("data-augmentation-deep-learning", "Mixed target: [0.7, 0.3, 0.0]", False, 1),
                        ("pinn-kan-topological-networks", "Exact physics loss: 0.0000", False, 0),
                        ("pinn-kan-topological-networks", "KAN-style output: 10", False, 1),
                        ("pinn-kan-topological-networks", "Boundary of boundary is zero: True", False, 2),
                        ("saving-deploying-deep-models", "Case 2: max error=0.0001, class agrees=False, pass=False", False, 0),
                        ("saving-deploying-deep-models", "Batch throughput: 178 images/s", False, 1),
                        ("saving-deploying-deep-models", "Raw storage reduction: 4x", False, 2),
                        ("deep-learning-nlp", "Cosine similarity: 0.990", False, 0),
                        ("deep-learning-nlp", "Predicted label: critical", False, 1),
                        ("deep-learning-intro", "Total trainable parameters: 23", False, 0),
                        ("math-foundations-deep-learning", "Pre-activation: 3.0", False, 0),
                        ("math-foundations-deep-learning", "New loss: 0.04", False, 1),
                        ("tensors-frameworks-gpus", "Unexpected broadcast shape: (4, 4)", False, 0),
                        ("tensors-frameworks-gpus", "FP32 input: 19267584 bytes, 18.4 MiB", False, 1),
                        ("neural-network-training-loop", "Updates per epoch: 3", False, 0),
                        ("neural-network-training-loop", "New loss: 1.62", False, 1),
                        ("neural-network-training-loop", "Validation changed weights: False", False, 2),
                        ("python-for-ml", "Scores above 80: [88, 95, 84]", False, 0),
                        ("python-for-ml", "Mean score: 85.0", False, 1),
                        ("python-for-ml", "Prediction for 5 hours: 80.0", False, 2),
                        ("numpy-essentials", "Reshaped dimensions: (2, 2, 3)", False, 0),
                        ("numpy-essentials", "Centered means are zero: True", False, 1),
                        ("numpy-essentials", "Prediction vector: [3.5, 7.5, 11.5]", False, 2),
                        ("pandas-essentials", "First three scores: [88, 75, 92]", False, 0),
                        ("pandas-essentials", "Filled age: 26.5", False, 1),
                        ("pandas-essentials", "Joined scores: [82, 76]", False, 2),
                        ("scikit-learn-essentials", "Test rows: 30", False, 0),
                        ("scikit-learn-essentials", "Training means: [2.5, 225.0]", False, 1),
                        ("scikit-learn-essentials", "CV folds: 3", False, 2),
                        ("ai-engineering-mlops", "Action: retention review", False, 0),
                        ("ml-data-feature-pipelines", "Score difference: 0.25", False, 0),
                        ("experiment-tracking-model-registry", "Eligible candidates: ['B']", False, 0),
                        ("batch-online-inference", "Ideal duration: 33 min 20 sec", False, 0),
                        ("ml-cicd-continuous-training", "Promote candidate: False", False, 0),
                        ("ml-monitoring-drift", "PSI: 0.0412", False, 0),
                        ("production-ai-reliability", "Design B: cost per 1000 = 0.00185 USD", False, 0),
                        ("ml-system-design", "Capacity after one failure: 1750", False, 0),
                        ("types-of-ml", "Updated action value: 2.0", False, 0),
                        ("supervised-learning-intro", "Predicted class: Pass", False, 0),
                        ("unsupervised-learning-intro", "Centers in grams: [125.0, 175.0]", False, 0),
                        ("batch-vs-online", "Results agree: True", False, 0),
                        ("ml-lifecycle", "Holdout MAE: 1.5", False, 0),
                        ("xgboost", "Split gain: 2.00", False, 0),
                    ]:
                        check_python_pilot(driver, slug, expected, plot, runner_index)
            finally:
                driver.quit()
        print("BROWSER QA PASS: all 12 project handbooks at desktop/mobile, all 167 lesson routes at mobile, ZIPs, progress UI, metadata and no horizontal overflow/hydration errors.")
    finally:
        server.terminate()
        try:
            server.wait(timeout=8)
        except subprocess.TimeoutExpired:
            server.kill()
            server.wait()


if __name__ == "__main__":
    main()
