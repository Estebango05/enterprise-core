import { GroupModel } from '../models/GroupModel.js';

export class MongoGroupRepository {
  async findById(id) {
    const group = await GroupModel.findById(id).populate('permisos');
    return group ? this.toDomain(group) : null;
  }

  async findByName(nombre) {
    const group = await GroupModel.findOne({ nombre }).populate('permisos');
    return group ? this.toDomain(group) : null;
  }

  async findAll() {
    const groups = await GroupModel.find().populate('permisos').sort({ nombre: 1 });
    return groups.map(this.toDomain);
  }

  async create(group) {
    const created = await GroupModel.create(group);
    const populated = await GroupModel.findById(created._id).populate('permisos');
    return this.toDomain(populated);
  }

  async update(id, group) {
    const updated = await GroupModel.findByIdAndUpdate(id, group, { new: true }).populate('permisos');
    return updated ? this.toDomain(updated) : null;
  }

  async delete(id) {
    const result = await GroupModel.findByIdAndDelete(id);
    return !!result;
  }

  toDomain(model) {
    return {
      _id: model._id.toString(),
      nombre: model.nombre,
      descripcion: model.descripcion,
      permisos: model.permisos?.map((p) => (typeof p === 'object' ? p._id?.toString() : p)) || [],
      estado: model.estado,
      tiempoInactividadPermitido: model.tiempoInactividadPermitido,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    };
  }
}

