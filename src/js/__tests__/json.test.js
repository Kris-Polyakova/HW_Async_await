import json from "../parser";

test('json function should convert ArrayBuffer to string', async () => {
    const testString = 'Hello Test';
    const buffer = new ArrayBuffer(testString.length * 2);
    const view = new Uint16Array(buffer);
    
    for (let i = 0; i < testString.length; i++) {
      view[i] = testString.charCodeAt(i);
    }
    
    const result = await json(buffer);
    expect(result).toBe('Hello Test');
  });
  
  test('json function should handle empty ArrayBuffer', async () => {
    const emptyBuffer = new ArrayBuffer(0);
    const result = await json(emptyBuffer);
    expect(result).toBe('');
  });
  
  test('json function should resolve after timeout', async () => {
    const buffer = new ArrayBuffer(10);
    const startTime = Date.now();
    await json(buffer);
    const endTime = Date.now();
    
    expect(endTime - startTime).toBeGreaterThanOrEqual(400);
  });