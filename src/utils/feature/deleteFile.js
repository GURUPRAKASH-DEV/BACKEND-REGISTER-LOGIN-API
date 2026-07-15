const fs = require("fs");  //fs na File System module.

const deleteFile = (filePath) => {
  if (fs.existsSync(filePath)) {  //"Indha file irukka?" nu check pannuthu.
    fs.unlinkSync(filePath);  //File ah permanently delete pannum.
  }
};

module.exports = deleteFile;