"""Require real browser execution of every enabled Modern AI teaching lab."""
import json
import subprocess
from pathlib import Path

from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait

from browser_smoke import BASE, ARTIFACTS, browser, wait_for_server

SKIPPED = {"durable-long-running-agents", "vector-databases"}


def normalize(text):
    return text.replace("\r\n", "\n").replace("\r", "\n").strip()


def main():
    server = subprocess.Popen(
        ["npm", "run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
        stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT,
    )
    driver = None
    try:
        wait_for_server()
        driver = browser(1440, 900)
        driver.get(BASE + "/")
        driver.execute_script("localStorage.setItem('learnml_analytics_consent_v1', 'denied')")
        total = 0
        for category in ("agentic", "genai", "llm"):
            labs = json.loads(Path(f"src/content/modernai/{category}TutorialLabs.json").read_text())
            for slug, lab in labs.items():
                driver.get(BASE + "/learn/" + slug)
                if slug in SKIPPED:
                    WebDriverWait(driver, 30).until(
                        lambda d: "browser database compatibility has not been verified" in d.find_element(By.TAG_NAME, "body").text
                    )
                    assert not driver.find_elements(By.CSS_SELECTOR, '[data-python-runner]')
                    print(f"Local-only database exercise retained: {slug}", flush=True)
                    continue
                runner = WebDriverWait(driver, 30).until(
                    lambda d: d.find_element(By.CSS_SELECTOR, '[data-python-runner][data-python-ready="true"]')
                )
                button = runner.find_element(By.XPATH, ".//button[normalize-space()='Run Code']")
                driver.execute_script("arguments[0].scrollIntoView({block:'center'})", button)
                button.click()
                output = WebDriverWait(driver, 150).until(
                    lambda d: runner.find_element(By.CSS_SELECTOR, '[data-python-output]')
                )
                assert not output.find_elements(By.CSS_SELECTOR, '[data-python-error]'), f"{slug}: {output.text}"
                # Compare the exact stdout, ignoring line endings and surrounding whitespace.
                actual = driver.execute_script(
                    "return arguments[0].querySelector('pre')?.textContent || ''", output
                )
                expected = lab["output"]
                assert normalize(actual) == normalize(expected), f"{slug}: actual={actual!r}; expected={expected!r}"
                total += 1
                if slug in {"agentic-ai-intro", "generative-ai-intro", "llm-intro"}:
                    driver.execute_script("arguments[0].scrollIntoView({block:'center'})", output)
                    driver.save_screenshot(str(ARTIFACTS / ("modern-ai-" + slug + ".png")))
                print(f"Actual Modern AI Python PASS: {slug}", flush=True)
        assert total == 47, total
        print("All 47 enabled Modern AI browser labs passed; two SQLite labs remain local-only.", flush=True)
    finally:
        if driver is not None:
            driver.quit()
        server.terminate()
        try:
            server.wait(timeout=8)
        except subprocess.TimeoutExpired:
            server.kill()
            server.wait()


if __name__ == "__main__":
    main()
