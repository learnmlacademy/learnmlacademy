// Scope each replacement to one known entry. Keep the original manifest,
// multiplicity checks, character floors and all other comparisons intact.
import { createHash } from 'node:crypto';
const hash = text => createHash('sha256').update(text).digest('hex');
const revisions = {
  "/blog": [
    [
      "In-depth articles on machine learning, data science, Python and career advice. Published by practising ML engineers.",
      "Compare algorithms, diagnose model failures and practice interview answers with worked examples from LearnMLAcademy . Reading times include code."
    ]
  ],
  "/contact": [
    [
      "Learn ML Academy is an independent educational publication dedicated to open-access machine learning, deep learning, and AI tutorials.",
      "LearnMLAcademy is an independent educational publication dedicated to open-access machine learning, deep learning, and AI tutorials with practice exercises."
    ]
  ],
  "/privacy": [
    [
      "This website uses cookies to personalize content and analyze traffic. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to Learn ML Academy or other websites on the Internet.",
      "This website uses cookies to personalize content and analyze traffic. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to LearnMLAcademy or other websites on the Internet."
    ],
    [
      "Learn ML Academy Editorial & Privacy Desk",
      "LearnMLAcademy Editorial and Privacy Contact"
    ]
  ],
  "/blog/what-is-rag": [
    [
      "Let's build a working RAG pipeline step by step using LangChain, FAISS, and OpenAI. We'll build a system that answers questions about a custom document.",
      "Build a question-answering pipeline using LangChain and FAISS. Run the retrieval steps locally, inspect the evidence and optionally connect an OpenAI chat model for generation. The fictional refund policy and course catalog below are sample data for this exercise."
    ],
    [
      "The model correctly says \"I don't have that information\" for the 90-day refund question — because that scenario isn't in the documents. This is RAG preventing hallucination: when the answer isn't in the retrieved context, the model admits it rather than inventing something.",
      "The parking question shares no vocabulary with the sources. The program stops before calling a model. Day 90 is different. The policy explicitly rules out refunds after day 60, so the correct answer for day 90 is no. For day 31, the same passage supports a 50% refund."
    ]
  ]
};

// The install command, three cells and their three printed results, in order.
const ragExamples = [
  [
    "ef1b354df7395431100c3a14b8313d593fb4ca421d6110ec0885c5db858af7df",
    "802eb1519a85116779663cb804e85c48d4a68f02857657bc4c53bcc57d2f358e"
  ],
  [
    "0bbafec4d5d01003c97fd95e731d691067202afb5a23a8a4df6efd0d107215ea",
    "4021a969fade78f5153d726d8eaca64516baab237ad915fbc162b6c4b89fc596"
  ],
  [
    "55c012496a29744c434979b7df054b81f2dfe878e89ca8b34ec3d7a02b2ce042",
    "0405b3adb0c3c67575e906a10d43effbc1c78a3bc2a8f6673dc6a83a32c39be0"
  ],
  [
    "088e28a194834636494495c88bf27c910197d50fc08e441e39be33314f71aebc",
    "283c5574923a67d661d8c3ad0f3474b3872b421fc5300fab8f479cdff105e8cd"
  ],
  [
    "21210804c87aa258c199eb2e9dc63e60e626d9a43d9614a03f3cdb208239ccbc",
    "aa62257b1758ec3a98bc7e4cbacf76c1cefa6407da4c9aea87c8a8831e121b3e"
  ],
  [
    "eec2ba3aaadb4298927e08e02f823ea25a5ff3b46ccbf75e925f8bef3e785f01",
    "4304b904c212e76c6280b74d7f971f73181b80588d58305d24bdcfc8fe8d0c40"
  ],
  [
    "c904df222a31513f59bfa4b00acba9f1f1d35d03e352e83e8d4ee2f2274ede11",
    "d60675f772ca5fb722b08608cc98956f25aacbedb573a8733c42cd000b3b6e57"
  ]
];

export function migrateEditorialCopy(baseline, route) {
  if (!Object.hasOwn(revisions, route)) return baseline;
  const paragraphs = [...baseline.paragraphs];
  for (const [from, to] of revisions[route]) {
    const matches = paragraphs.filter(p => p.text === from);
    if (matches.length !== 1 || matches[0].count !== 1 || matches[0].hash !== hash(from)) {
      throw new Error('Unexpected editorial paragraph on ' + route);
    }
    paragraphs[paragraphs.indexOf(matches[0])] = { ...matches[0], text: to, hash: hash(to) };
  }
  if (route !== '/blog/what-is-rag') return { ...baseline, paragraphs };
  if (baseline.codeBlocks.length !== ragExamples.length) throw new Error('Unexpected RAG example count');
  const codeBlocks = baseline.codeBlocks.map((block, index) => {
    const [oldHash, newHash] = ragExamples[index];
    if (block.hash !== oldHash) throw new Error('Unexpected RAG example ' + block.index);
    return { ...block, hash: newHash };
  });
  return { ...baseline, paragraphs, codeBlocks };
}
