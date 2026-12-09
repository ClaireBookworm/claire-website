// clairebookworm.com/resume → the pdf (so it can be linked directly)
module.exports = {
  async redirects() {
    return [{ source: '/resume', destination: '/claire_resume.pdf', permanent: false }];
  },
};
