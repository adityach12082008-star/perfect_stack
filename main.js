const r = require("raylib");

const createBox = (x, y, width, color) => {
  return { x, y, width, height: 25, color, isMoving: true, direction: 1 };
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

  const boxes = [baseBox, movingBox];

  return { boxes, movingBox };
};

const moveBox = (box) => {
  const speed = 2;
  const maxWidth = r.GetScreenWidth();

  if (!box.isMoving) {
    return;
  }

  if (box.x > 0 && box.x + box.width <= maxWidth) {
    box.x += speed * box.direction;
  }

  if (box.x + box.width >= maxWidth) {
    box.direction -= 1;
    box.x += speed * box.direction;
  }

  if (box.x <= 0) {
    box.direction -= -1;
    box.x += speed * box.direction;
  }
};

const update = (world) => {
  const { movingBox } = world;

  moveBox(movingBox);
};

const drawBox = (box) => {
  r.DrawRectangleRec(box, box.color);
  r.DrawRectangleLinesEx(box, 1, r.WHITE);
};

const drawBoxes = (boxes) => {
  boxes.forEach((box) => drawBox(box));
};

const draw = (world) => {
  const { boxes } = world;
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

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
