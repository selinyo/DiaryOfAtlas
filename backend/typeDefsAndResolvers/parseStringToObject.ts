export function parseStringToObject(sortingString) {
  const sortingObject = {};

  if (!sortingString) return sortingObject;
  const [fieldName, direction] = sortingString.trim().split(':');
  if (fieldName) {
    if (direction == 'Ascending'){
      sortingObject[fieldName] = 1;
    } else if (direction == 'Descending'){
      sortingObject[fieldName] = -1;
    }
  }

  return sortingObject;
}