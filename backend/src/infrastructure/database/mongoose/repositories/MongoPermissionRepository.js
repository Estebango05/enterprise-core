import { PermissionModel } from '../models/PermissionModel.js';

export class MongoPermissionRepository {
  async findById(id) {
    const permission = await PermissionModel.findById(id);
    return permission ? this.toDomain(permission) : null;
  }

  async findByName(nombre) {
    const permission = await PermissionModel.findOne({ nombre });
    return permission ? this.toDomain(permission) : null;
  }

  async findAll() {
    const permissions = await PermissionModel.find().sort({ nombre: 1 });
    return permissions.map(this.toDomain);
  }

  async create(permission) {
    const created = await PermissionModel.create(permission);
    return this.toDomain(created);
  }

  async update(id, permission) {
    const updated = await PermissionModel.findByIdAndUpdate(id, permission, { new: true });
    return updated ? this.toDomain(updated) : null;
  }

  async delete(id) {
    const result = await PermissionModel.findByIdAndDelete(id);
    return !!result;
  }

  toDomain(model) {
    return {
      _id: model._id.toString(),
      nombre: model.nombre,
      descripcion: model.descripcion,
      estado: model.estado,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    };
  }
}

