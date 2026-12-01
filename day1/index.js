const fs = require("node:fs");

getKLeastRepeatedValues = (array, k) => {
  const freqMap = getFrequencyMap(array);
  const uniqueValues = [...Object.keys(freqMap)];
  uniqueValues.sort((a, b) => freqMap[a] - freqMap[b]);
  return uniqueValues.splice(0, k).map((value) => Number(value));
};

getKMostRepeatedValues = (array, k) => {
  const freqMap = getFrequencyMap(array);
  const uniqueValues = [...Object.keys(freqMap)];
  uniqueValues.sort((a, b) => freqMap[b] - freqMap[a]);
  return uniqueValues.splice(0, k).map((value) => Number(value));
};

const getFrequencyMap = (array) => {
  const map = {};
  array.forEach((value) => {
    if (map[value]) {
      map[value] = map[value] + 1;
    } else {
      map[value] = 1;
    }
  });
  return map;
};

const fileToArray = (filePath) => {
  const file = fs.readFileSync(filePath, "utf8");
  return file.split("\n");
};

const main = (filePath) => {
  const arrayOfDigits = fileToArray(filePath);
  /*
    part 1
  */
  const values = getKMostRepeatedValues(arrayOfDigits, 3);
  console.log(values.reduce((value, reducer) => value * reducer, 1));

  /* 
    part 2
  */

  const values2 = getKLeastRepeatedValues(arrayOfDigits, 3);
  console.log(values2.reduce((value, reducer) => value * reducer, 1));
};

main("./day1/realfile.txt");
