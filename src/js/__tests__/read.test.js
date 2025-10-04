import read from "../reader";

test('read function should return ArrayBuffer', async () => {
    const buffer = await read();

    expect(buffer).toBeInstanceOf(ArrayBuffer);
  });

  test('read function should return not empty ArrayBuffer', async () => {
    const buffer = await read();

    expect(buffer.byteLength).toBeGreaterThan(0);
  });

  test('read function should return correct ArrayBuffer', async () => {
    const buffer = await read();
    const view = new Uint16Array(buffer);
    const resultString = String.fromCharCode.apply(null, view);
    const data = JSON.parse(resultString);

    expect(data.id).toBe(9);
  });