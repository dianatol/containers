export class Team {
  constructor() {
    this.members = new Set();
  }

  add(character) {
    if (this.members.has(character)) {
      throw new Error('Персонаж уже существует в команде');
    }
    this.members.add(character);
    return this;
  }

  addAll(...characters) {
    characters.forEach(character => {
      if (!this.members.has(character)) {
        this.members.add(character);
      }
    });
    return this;
  }

  toArray() {
    return Array.from(this.members);
  }
}
