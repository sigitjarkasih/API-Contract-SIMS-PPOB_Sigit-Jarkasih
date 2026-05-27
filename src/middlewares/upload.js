const multer = require('multer')
const path = require('path')

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'src/uploads/profile')
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + '-' + file.originalname.replace(/\s/g, '')

    cb(null, uniqueName)
  }
})

// filter image only
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/jpg']

  if (allowed.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Only image files allowed'), false)
  }
}

const upload = multer({
  storage,
  fileFilter
})

module.exports = upload