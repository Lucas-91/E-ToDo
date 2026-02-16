const jwt = require("jsonwebtoken");

const authCookieMiddleware = (req, res, next) => {
  const rawCookies = req.headers.cookie;
  if (!rawCookies) {
    res.status(401).send('not authenticate')
  }

  const cookies = rawCookies.split("; ").reduce((acc, cookie) => {
    const [name, value] = cookie.split("=");
    acc[name] = value;
    return acc;
  }, {});

  const token = cookies.authcookie;
  if (token) {
    try {
      const payload = jwt.verify(token, process.env.TOKEN_SECRET);
      req.user = payload;
    } catch (err) {
    }
  } else {
    res.status(401).send('jwt does not belong to here')
  }

  next();
};

module.exports = authCookieMiddleware;