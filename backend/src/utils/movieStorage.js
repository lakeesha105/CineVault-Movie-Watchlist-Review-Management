
const fs = require("fs").promises;
const path = require("path");

const dataFile = path.join(__dirname, "../../data/movies.json");

let writeQueue = Promise.resolve();

async function getMovies() {
  try {
    const data = await fs.readFile(dataFile, "utf8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.writeFile(dataFile, "[]", "utf8");
      return [];
    }
    throw error;
  }
}

function saveMovies(movies) {
  const writeOperation = async () => {
    const tempFile = `${dataFile}.${Date.now()}.${Math.random()
      .toString(16)
      .slice(2)}.tmp`;

    try {
      await fs.writeFile(
        tempFile,
        JSON.stringify(movies, null, 2),
        "utf8"
      );

      await fs.rename(tempFile, dataFile);
    } catch (error) {
      try {
        await fs.unlink(tempFile);
      } catch (cleanupError) {
        if (cleanupError.code !== "ENOENT") {
          console.error("Temporary file cleanup failed:", cleanupError);
        }
      }

      throw error;
    }
  };

  const currentWrite = writeQueue.then(writeOperation);

  // Keep the queue usable even if one write fails.
  writeQueue = currentWrite.catch(() => {});

  return currentWrite;
}

module.exports = {
  getMovies,
  saveMovies
};
