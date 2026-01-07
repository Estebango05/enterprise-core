import mongoose from 'mongoose';

const groupSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    descripcion: {
      type: String,
      required: true,
      trim: true,
    },
    permisos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Permission',
      },
    ],
    estado: {
      type: Boolean,
      default: true,
    },
    tiempoInactividadPermitido: {
      type: Number,
      default: 30,
    },
  },
  {
    timestamps: true,
  }
);

export const GroupModel = mongoose.model('Group', groupSchema);

