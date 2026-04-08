// start.test.js
import { Team } from './start.js';
import { Character } from './character.js';
import { describe, expect } from '@jest/globals';

describe('Team', () => {
  let team;
  let warrior, mage, archer;

  beforeEach(() => {
    team = new Team();
    warrior = new Character('Warrior');
    mage = new Character('Mage');
    archer = new Character('Archer');
  });

  test('При создании Team список членов пуст', () => {
    expect(team.toArray()).toEqual([]);
  });

  test('Проверка функциональности add', () => {
    team.add(warrior);
    expect(team.toArray()).toEqual([warrior]);
  });

  test('Проверка на ошибку при попытке добавить существующий объект используя add()', () => {
    team.add(warrior);
    expect(() => team.add(warrior)).toThrow('Персонаж уже существует в команде');
  });

  test('Проверка addAll на функциональность', () => {
    team.addAll(warrior, mage, archer);
    expect(team.toArray()).toEqual([warrior, mage, archer]);
  });

  test('Проверка на игнорирование дубликата при попытке добавить дубликат используя addAll()', () => {
    team.add(warrior);
    team.addAll(warrior, mage);
    expect(team.toArray()).toEqual([warrior, mage]);
  });

  test('Проверка на возврат this', () => {
    const result = team.add(warrior).addAll(mage, archer);
    expect(result).toBe(team);
    expect(team.toArray()).toEqual([warrior, mage, archer]);
  });

  test('Проверяет toArray() на возврат массива с правильными данными', () => {
    team.addAll(warrior, mage);
    const array = team.toArray();
    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(2);
  });

  test('Проверяет, что Set сравнивает объекты по ссылке, а не по значению', () => {
    const anotherWarrior = new Character('Warrior');
    team.add(warrior);
    team.add(anotherWarrior);
    expect(team.toArray()).toEqual([warrior, anotherWarrior]);
  });
});
