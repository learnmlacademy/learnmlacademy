// Exact, reviewed migration for the Digit Recognizer epoch-loss enhancement.
 // The historical preservation manifest stays unchanged. All other checks run normally.
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';

const route = '/projects/digit-recognizer';
const approved = [
  {
    "index": 4,
    "path": "projects/digit-recognizer/README.md",
    "oldHash": "cfb37532cb3842b170e81fe34fa9fd5043f833ae8475ed69f533b87e743b5ed5",
    "newHash": "4b66a7274e3c8a16bd2a241b7a8a60f6602804e323d740dec622e677ea65e780"
  },
  {
    "index": 6,
    "path": "projects/digit-recognizer/src/digits.py",
    "oldHash": "db49bdfc9330aaa200486e9d5e137a8390f75be3db7a29114a0ab871e9dc04e0",
    "newHash": "0da7dccfe69e68a175f1658eb5df48e56b482eae52d262afdd7b2c26dcf8cd2a"
  },
  {
    "index": 9,
    "path": "projects/digit-recognizer/tests/test_digits.py",
    "oldHash": "6f4f970365ecf76f9616b64ba9186057713838ebdc3b9c9a26726d270abbecdc",
    "newHash": "c05b04b63e0c0dd7791b4eacb7e75c165421f13fdd48d8d3b50422f6107f468d"
  }
];
const sha256 = value => createHash('sha256').update(value).digest('hex');

export async function migrateDigitEpochLoss(manifest, readSource = file => fs.readFile(file, 'utf8')) {
  const original = manifest.pages[route];
  if (!original) throw new Error('Missing Digit Recognizer baseline');
  const blocks = [...original.codeBlocks];
  for (const revision of approved) {
    const matches = blocks.flatMap((block, i) => block.index === revision.index && block.hash === revision.oldHash && sha256(block.code) === revision.oldHash ? [i] : []);
    if (matches.length !== 1) throw new Error('Unexpected original digit code block: ' + revision.index);
    const code = await readSource(revision.path);
    if (sha256(code) !== revision.newHash) throw new Error('Unapproved Digit Recognizer source revision: ' + revision.path);
    const i = matches[0];
    blocks[i] = {...blocks[i], code, hash: revision.newHash};
  }
  const zips = [...manifest.protectedAssets.projectStarterZips];
  const matches = zips.flatMap((zip,i) => zip.filename === 'digit-recognizer.zip' && zip.currentLocalPath === 'public/project-starters/digit-recognizer.zip' && zip.sha256 === '2cc8892d5b3173904b34ed686961598c50a60457c2d3915cfcf67f14eaa58d66' && zip.size === 7962 ? [i] : []);
  if (matches.length !== 1) throw new Error('Unexpected original digit archive fingerprint');
  const i = matches[0];
  zips[i] = {...zips[i], size: 8974, sha256: '8401308ee64a493c293f94691a31ece2bb59facb327ec9df2e17850d63acbc3e'};
  return {...manifest, pages:{...manifest.pages,[route]:{...original,codeBlocks:blocks}},protectedAssets:{...manifest.protectedAssets,projectStarterZips:zips}};
}
