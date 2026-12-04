const chop = (currentBox, previousBox) => {
  const previousBoxLeftEdge = previousBox.x;
  const previousBoxRightEdge = previousBox.x + previousBox.width;

  const currentBoxLeftEdge = currentBox.x;
  const currentBoxRightEdge = currentBox.x + currentBox.width;

  const isLeftEdgeOutOfBounds = currentBoxLeftEdge < previousBoxLeftEdge;
  const isRightEdgeOutOfBounds = currentBoxRightEdge > previousBoxRightEdge;

  if (isLeftEdgeOutOfBounds) {
    const x = previousBoxLeftEdge;
    const width = currentBoxRightEdge - previousBoxLeftEdge;

    return { ...currentBox, x, width };
  }

  if (isRightEdgeOutOfBounds) {
    const width = previousBoxRightEdge - currentBoxLeftEdge;

    return { ...currentBox, width };
  }

  return { ...currentBox };
};

module.exports = {
  chop,
};
