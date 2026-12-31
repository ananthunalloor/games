const player1 = "X";
const player2 = "O";

const winCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const Nera = () => {
  return (
    <div className="flex flex-col items-center h-full w-full">
      <h1 className="text-5xl font-light pt-4">Nera</h1>

      <div className="mt-40">
        <div className="grid grid-cols-3 gap-4">
          {[...Array(9)].map((_, index) => (
            <div
              key={index}
              className="w-40 h-40 bg-gray-200 flex items-center justify-center text-2xl font-bold rounded"
            >
              {index}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
