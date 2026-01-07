import { UserModel } from '../models/UserModel.js';

export class MongoUserRepository {
  async findById(id) {
    const user = await UserModel.findById(id).populate('grupos permisos');
    return user ? this.toDomain(user) : null;
  }

  async findByUsername(username) {
    const user = await UserModel.findOne({ nombreUsuario: username }).populate('grupos permisos');
    return user ? this.toDomain(user) : null;
  }

  async findByEmail(email) {
    const user = await UserModel.findOne({ correoElectronico: email }).populate('grupos permisos');
    return user ? this.toDomain(user) : null;
  }

  async findByDocument(document) {
    const user = await UserModel.findOne({ documento: document }).populate('grupos permisos');
    return user ? this.toDomain(user) : null;
  }

  async findAll() {
    const users = await UserModel.find().populate('grupos permisos').sort({ createdAt: -1 });
    return users.map(this.toDomain);
  }

  async create(user) {
    const createdUser = await UserModel.create(user);
    const populated = await UserModel.findById(createdUser._id).populate('grupos permisos');
    return this.toDomain(populated);
  }

  async update(id, user) {
    const updatedUser = await UserModel.findByIdAndUpdate(id, user, { new: true }).populate('grupos permisos');
    return updatedUser ? this.toDomain(updatedUser) : null;
  }

  async delete(id) {
    const result = await UserModel.findByIdAndDelete(id);
    return !!result;
  }

  async updateLastAccess(id) {
    await UserModel.findByIdAndUpdate(id, { lastAccess: new Date(), isOnline: true });
  }

  async setOnlineStatus(id, isOnline) {
    await UserModel.findByIdAndUpdate(id, { isOnline });
  }

  toDomain(model) {
    return {
      _id: model._id.toString(),
      nombre: model.nombre,
      apellido: model.apellido,
      documento: model.documento,
      correoElectronico: model.correoElectronico,
      nombreUsuario: model.nombreUsuario,
      password: model.password,
      grupos: model.grupos?.map((g) => (typeof g === 'object' ? g._id?.toString() : g)) || [],
      permisos: model.permisos?.map((p) => (typeof p === 'object' ? p._id?.toString() : p)) || [],
      estado: model.estado,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
      lastAccess: model.lastAccess,
      isOnline: model.isOnline,
    };
  }
}

