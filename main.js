const r = require("raylib");
const { chop } = require("./chop");

const getColor = () => ({
  r: r.GetRandomValue(0, 255),
  g: r.GetRandomValue(0, 255),
  b: r.GetRandomValue(0, 255),
  a: 255,
});

const createBox = (x, y, width) => {
  return { x, y, width, height: 25, color: getColor(), isMoving: true, velocity: 5 * 60 };
};

const setup = () => {
  const SCREEN_SIZE = 600;
  const INITIAL_WIDTH = 180;
  const INITIAL_POS = SCREEN_SIZE / 2 - INITIAL_WIDTH / 2;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN_SIZE, SCREEN_SIZE, "PERFECT STACK");
  r.SetTargetFPS(60);

  const isGameOver = false;
  const score = 0;
  const baseBox = createBox(INITIAL_POS, 600 - 25, INITIAL_WIDTH);
  const movingBox = createBox(INITIAL_POS, 600 - 50, INITIAL_WIDTH);

  const boxes = [baseBox];

  return { boxes, movingBox, isGameOver, score };
};

const isOutOfBounds = ({ x, width }, minRange, maxRange) => {
  return x < minRange || x + width > maxRange;
};

const moveBox = (box, deltaTime) => {
  const maxRange = r.GetScreenWidth();
  const minRange = 0;

  if (!box.isMoving) {
    return;
  }

  box.x += box.velocity * deltaTime;

  if (isOutOfBounds(box, minRange, maxRange)) {
    box.velocity = -box.velocity;
  }
};

const updateMovingBox = (previousBox) => {
  const y = previousBox.y - previousBox.height;
  const isMoving = true;

  return { ...previousBox, y, isMoving, color: getColor() };
};

const updateStack = (stack, movingBox, world) => {
  movingBox.isMoving = false;
  const choppedBox = chop(movingBox, stack[0]);

  if (choppedBox.width <= 0) {
    world.isGameOver = true;
    return stack;
  }

  world.movingBox = updateMovingBox(choppedBox);
  world.score++;

  return [choppedBox, ...stack];
};

const update = (world) => {
  const deltaTime = r.GetFrameTime();
  const { movingBox, boxes } = world;

  if (world.isGameOver) {
    return;
  }

  moveBox(movingBox, deltaTime);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    world.boxes = updateStack(boxes, movingBox, world);
  }
};

const drawBox = (box) => {
  r.DrawRectangleRec(box, box.color);
  r.DrawRectangleLinesEx(box, 1, r.WHITE);
};

const drawBoxes = (boxes) => {
  boxes.forEach((box) => drawBox(box));
};

const drawGameOver = () => {
  const x = r.GetScreenWidth() / 2 - 100;
  const y = r.GetScreenHeight() / 6;
  r.DrawText("Game Over!", x, y, 35, r.RED);
};

const draw = (world) => {
  const { boxes, movingBox, isGameOver, score } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBox(movingBox);
  drawBoxes(boxes);

  if (isGameOver) {
    drawGameOver();
  }

  r.DrawText(`Score: ${score}`, 20, 20, 25, r.WHITE);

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
