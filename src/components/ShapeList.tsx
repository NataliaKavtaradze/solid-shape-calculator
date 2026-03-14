import type{ Shape } from '../types/Shape';

interface Props {
  shapes: Shape[];
  onDelete: (index: number) => void;
}

export default function ShapeList({ shapes, onDelete }: Props) {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">დამატებული ფიგურები ({shapes.length})</h2>
      {shapes.length === 0 ? (
        <p className="text-gray-500">ჯერ არაფერია დამატებული...</p>
      ) : (
        <div className="space-y-3">
          {shapes.map((shape, i) => (
            <div key={i} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
              <div>
                <div className="font-medium">{shape.getDescription()}</div>
                <div className="text-green-600 font-bold">
                  ფართობი: {shape.calculateArea().toFixed(2)} სმ²
                </div>
              </div>
              <button
                onClick={() => onDelete(i)}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                🗑 წაშლა
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}