import jwt from 'jsonwebtoken'
import {getById} from "./stores/whisper.js";

export function checkPasswordStrength (password) {
  // Minimum eight characters, at least one letter, one number and one special character:
  const strengthRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
  return strengthRegex.test(password)
}

export function generateToken (data) {
  return jwt.sign({
    data
  }, process.env.JWT_SECRET, { expiresIn: '1h' })
}

export function requireAuthentication (req, res, next) {
  const token = req.headers.authentication
  if (!token) {
    res.status(401).json({ error: 'No token provided' })
    return
  }
  try {
    const accessToken = token.split(' ')[1]
    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET)
    req.user = decoded.data
    next()
  } catch (error) {
    console.log(error);
    res.status(401).json({ error: 'Invalid token' })
  }
}

export async function ownsWhisper(req, res, next) {
  const id = req.params.id;
  const userId = req.user.userId;

  const whisper = await getById(id);
  if (!whisper) {
    return res.status(404).json({error: 'No whisper found'})
  }

  if (whisper.author._id.toString() !== userId) {
    return res.status(401).json({error: 'You do not own this whisper.'})
  }

  next();
}
