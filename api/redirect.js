const TARGET = "https://script.google.com/a/*/macros/s/AKfycbwYgtsK8aOAOpBPR56_ip6Yxobe1ivEt0Bf7gDjFGG7m7IIeOyoc6ekiblfDMZfF0P-/exec";

module.exports = (req, res) => {
  res.writeHead(302, { Location: TARGET });
  res.end();
};
