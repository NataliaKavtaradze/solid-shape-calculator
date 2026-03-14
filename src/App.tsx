import { useState, useMemo } from 'react';
import ShapeForm from './components/ShapeForm';
import ShapeList from './components/ShapeList';
import type { Shape, IAreaCalculator } from './shapes';
import { AreaCalculator } from './shapes';

function App() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const calculator: IAreaCalculator = useMemo(() => new AreaCalculator(), []);

  const totalArea = calculator.calculateTotal(shapes);

  const handleAdd = (shape: Shape) => {
    setShapes(prev => [...prev, shape]);
  };

  const handleDelete = (index: number) => {
    setShapes(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-2 text-blue-700">
          ფიგურების ფართობის გამომთვლელი
        </h1>
        <p className="text-center text-gray-600 mb-12">SOLID პრინციპებით აგებული React აპლიკაცია</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ShapeForm onAdd={handleAdd} />
          
          <div>
            <ShapeList shapes={shapes} onDelete={handleDelete} />
            
            {shapes.length > 0 && (
              <div className="mt-6 bg-white p-6 rounded-2xl shadow-md text-center">
                <div className="text-3xl font-bold text-green-700">
                  საერთო ფართობი: {totalArea.toFixed(2)} სმ²
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
