// User model
export class User {
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  // Static method to create from API response
  static fromAPI(data) {
    return new User(data.userId, data.name, data.email);
  }
}