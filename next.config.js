// short urls people guess, sent to where the thing actually lives
module.exports = {
  async redirects() {
    return [
      { source: '/resume', destination: '/claire_resume.pdf', permanent: false },
      { source: '/projects', destination: '/gallery', permanent: false },
      { source: '/about', destination: '/', permanent: false },
      { source: '/blog', destination: '/writing', permanent: false },
      { source: '/posts', destination: '/writing', permanent: false },
    ];
  },
};
