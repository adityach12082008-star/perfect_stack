const r = require("raylib");
const { chop } = require("./chop");

const createBox = (x, y, width, color) => {
  return { x, y, width, height: 25, color, isMoving: true, velocity: 5 * 60 };
};

const setup = () => {
  const SCREEN_SIZE = 600;
  const INITIAL_WIDTH = 180;
  const INITIAL_POS = SCREEN_SIZE / 2 - INITIAL_WIDTH / 2;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN_SIZE, SCREEN_SIZE, "PERFECT STACK");
  r.SetTargetFPS(60);

  const baseBox = createBox(INITIAL_POS, 600 - 25, INITIAL_WIDTH, r.BLUE);
  const movingBox = createBox(INITIAL_POS, 600 - 50, INITIAL_WIDTH, r.RED);

  const boxes = [baseBox];

  return { boxes, movingBox };
};

const isOutOfBounds = ({ x, width }, minRange, maxRange) => {
  return x < minRange || x + width > maxRange;
};

const moveBox = (box, deltaTime) => {
  const maxRange = r.GetScreenWidth();
  const minRange = 0;

  if (!box.isMoving) {
    // updatePosition
    // updateVelocity
    return;
  }
  // update position
  box.x += box.velocity * deltaTime;
  // update velocity
  if (isOutOfBounds(box, minRange, maxRange)) {
    box.velocity = -box.velocity;
  }
};

const updateStack = (stack, movingBox) => {
  movingBox.isMoving = false;
  const choppedBox = chop(movingBox, stack[0]);

  return [choppedBox, ...stack];
};

const updateMovingBox = (previousBox) => {
  const y = previousBox.y - 25;
  const isMoving = true;

  return { ...previousBox, y, isMoving };
};

const update = (world) => {
  const deltaTime = r.GetFrameTime();
  const { movingBox, boxes } = world;

  moveBox(movingBox, deltaTime);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    world.boxes = updateStack(boxes, movingBox);
    world.movingBox = updateMovingBox(world.boxes[0]);
  }
};

const drawBox = (box) => {
  r.DrawRectangleRec(box, box.color);
  r.DrawRectangleLinesEx(box, 1, r.WHITE);
};

const drawBoxes = (boxes) => {
  boxes.forEach((box) => drawBox(box));
};

const draw = (world) => {
  const { boxes, movingBox } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBox(movingBox);
  drawBoxes(boxes);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
  r.CloseWindow();
};

main();
