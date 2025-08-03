// TO GET UNIQUE OBJECTS FILLTER ON THE BASIS OF KEY 
export function getUniqueItems(arr, key) {
    const seen = new Set();
    const result = [];

    for (const item of arr) {
      const value = item[key];
      if (!seen.has(value)) {
        seen.add(value);
        result.push(item);
      }
    }

    return result;
}