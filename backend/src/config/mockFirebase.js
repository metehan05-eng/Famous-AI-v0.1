// Mock Firestore for development without Firebase credentials
class MockCollection {
  constructor(name) {
    this.name = name;
    this.data = new Map();
  }

  doc(id) {
    return {
      id,
      set: async (data) => {
        this.data.set(id, { ...data, id });
      },
      get: async () => ({
        exists: this.data.has(id),
        id,
        data: () => this.data.get(id)
      }),
      update: async (updates) => {
        if (this.data.has(id)) {
          this.data.set(id, { ...this.data.get(id), ...updates });
        }
      }
    };
  }

  async add(data) {
    const id = Date.now().toString();
    this.data.set(id, { ...data, id });
    return { id };
  }

  where(field, op, value) {
    return {
      get: async () => {
        const results = [];
        for (const [id, doc] of this.data) {
          if (doc[field] === value) {
            results.push({
              id,
              data: () => doc
            });
          }
        }
        return results;
      }
    };
  }

  async get() {
    const results = [];
    for (const [id, doc] of this.data) {
      results.push({
        id,
        data: () => doc
      });
    }
    return results;
  }
}

class MockFirestore {
  constructor() {
    this.collections = new Map();
  }

  collection(name) {
    if (!this.collections.has(name)) {
      this.collections.set(name, new MockCollection(name));
    }
    return this.collections.get(name);
  }
}

export const mockDb = new MockFirestore();
export const mockAuth = {
  verifyIdToken: async (token) => {
    // Mock token verification - return mock user
    return {
      uid: 'mock-user-id',
      email: 'user@example.com',
      name: 'Mock User'
    };
  }
};