export function parseStringToObject(sortingString) {
  const sortingObject = {};

  if (!sortingString) return sortingObject;


  const [fieldName, direction] = sortingString.trim().split(':');
  if (fieldName) {
    if (direction == 'Ascending'){
      console.log(direction)
      sortingObject[fieldName] = 1;
    } else if (direction == 'Descending'){
      console.log(direction)
      sortingObject[fieldName] = -1;
    }
  }

  console.log(sortingObject);
  return sortingObject;
}