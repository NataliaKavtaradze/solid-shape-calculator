import { useState, useEffect } from 'react';
import type { ShapeType, Shape } from '../shapes';
import { shapeConfigs } from '../shapes';

interface Props {
  onAdd: (shape: Shape) => void;
}

export default function ShapeForm({ onAdd }: Props) {
  const [type, setType] = useState<ShapeType>('circle');
  const [params, setParams] = useState<Record<string, number>>({});

  const config = shapeConfigs[type];


  useEffect(() => {
    const defaults: Record<string, number> = {};
    config.fields.forEach(f => defaults[f.key] = f.default);
    setParams(defaults);
  }, [type]);

  const handleAdd = () => {
    const shape = config.create(params);
    onAdd(shape);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">ახალი ფიგურის დამატება</h2>
      
      <label className="block mb-2 font-medium">ფიგურის ტიპი:</label>
      <select
        value={type}
        onChange={e => setType(e.target.value as ShapeType)}
        className="w-full p-3 border rounded-lg mb-6"
      >
        {Object.entries(shapeConfigs).map(([key, c]) => (
          <option key={key} value={key}>{c.label}</option>
        ))}
      </select>

      {config.fields.map(field => (
        <div key={field.key} className="mb-4">
          <label className="block mb-1">{field.label}:</label>
          <input
            type="number"
            value={params[field.key] ?? ''}
            onChange={e => setParams({ ...params, [field.key]: Number(e.target.value) })}
            className="w-full p-3 border rounded-lg"
          />
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
      >
        ➕ დაამატე ფიგურა
      </button>
    </div>
  );
}