// Reviewed README-only starter archive regeneration; evidence: Actions run 48039882259.
 // Non-README entries compared byte-for-byte after decompression; README matches source.
 // Preserve the historical manifest and require the exact original fingerprints before migration.
const revisions = [
  {
    "filename": "titanic-survival.zip",
    "oldSize": 26322,
    "oldHash": "c7f8c38d21131c0719197a0e3a7228adae47d5518c7e659a25358b7ce2b83b44",
    "size": 26568,
    "sha256": "ce2067012f18b040f4717df21bc5aa959cdf2eb48fedcb2deb642432061475f8"
  },
  {
    "filename": "customer-segmentation.zip",
    "oldSize": 14359,
    "oldHash": "8ab1043d329bc8b6219605e2d456063bac4a5d6db3242bde667810cfd618bac8",
    "size": 14774,
    "sha256": "8a2844a0d0630f3514246809c4d9e12e16d4f1884e60c5ddf9b381c3b8c06a34"
  }
];
export function migratePhase9StarterReadmes(manifest) {
  const zips = [...manifest.protectedAssets.projectStarterZips];
  for (const revision of revisions) {
    const matches = zips.flatMap((entry, index) => entry.filename === revision.filename &&
      entry.currentLocalPath === 'public/project-starters/' + revision.filename &&
      entry.size === revision.oldSize && entry.sha256 === revision.oldHash ? [index] : []);
    if (matches.length !== 1) throw new Error('Unexpected historical starter archive: ' + revision.filename);
    const i = matches[0];
    zips[i] = { ...zips[i], size: revision.size, sha256: revision.sha256 };
  }
  return { ...manifest, protectedAssets: { ...manifest.protectedAssets, projectStarterZips: zips } };
}
