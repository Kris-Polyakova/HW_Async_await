import { loadGameSaving } from "../loadGameSaving";
import json from "../parser";
import read from "../reader";

jest.mock('../reader');
jest.mock('../parser');


test('should load game saving successfully', async () => {
  const buffer = 'buffer';
  const jsonStr = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
  
  const expectedValue = {
    id: 9,
    created: 1546300800,
    userInfo: {
      id: 1,
      name: "Hitman",
      level: 10,
      points: 2000
    }
  };

  read.mockResolvedValue(buffer);
  json.mockResolvedValue(jsonStr);

  const result = await loadGameSaving();
  expect(result).toEqual(expectedValue);
});

test('should handle errors', async () => {
  read.mockRejectedValue(new Error('Read failed'));
  await expect(loadGameSaving()).rejects.toThrow('Read failed');
});