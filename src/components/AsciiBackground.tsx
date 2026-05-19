import { useState, useCallback, useRef, useEffect } from 'react';

const CODE_HARBOR_ASCII = `,ad8888ba,                         88                        88                                    
 d8"'    \`\\"8b                        88                        88        88                          88                                    
d8'                                  88                        88        88                          88                                    
88              ,adPPYba,    ,adPPYb,88   ,adPPYba,            88aaaaaaaa88  ,adPPYba,  8b,dPPYba,  88,dPPYba,    ,adPPYba,   8b,dPPYba,  
88             a8"     "8a  a8"    \`Y88  a8P_____88            88""""""""88  ""     \`Y8  88P'   "Y8  88P'    "8a  a8"     "8a  88P'   "Y8  
Y8,            8b       d8  8b       88  8PP"""""""            88        88  ,adPPPPP88  88          88       d8  8b       d8  88          
 Y8a.    .a8P  "8a,   ,a8"  "8a,   ,d88  "8b,   ,aa            88        88  88,    ,88  88          88b,   ,a8"  "8a,   ,a8"  88          
  \`\\"Y8888Y"'    \`\\"YbbdP"'    \`\\"8bbdP"Y8   \`\\"Ybbd8"'            88        88  \`\\"8bbdP"Y8  88          8Y"Ybbd8"'    \`\\"YbbdP"'   88          
                                                                                                                                           
                                                   888888888888`;

const SCRAMBLE_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

interface ScrambleChar {
  char: string;
  original: string;
  isScrambled: boolean;
  scrambleTimer: number | null;
}

export const AsciiBackground = () => {
  const [grid, setGrid] = useState<ScrambleChar[][]>(() => {
    const lines = CODE_HARBOR_ASCII.split('\n');
    return lines.map(line =>
      line.split('').map(char => ({
        char,
        original: char,
        isScrambled: false,
        scrambleTimer: null,
      }))
    );
  });

  const gridRef = useRef<HTMLDivElement>(null);
  const charElementsRef = useRef<(HTMLSpanElement | null)[][]>([]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!gridRef.current) return;

    const rect = gridRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const charWidth = rect.width / (grid[0]?.length || 1);
    const charHeight = rect.height / grid.length;

    const hoverCol = Math.floor(mouseX / charWidth);
    const hoverRow = Math.floor(mouseY / charHeight);
    const radius = 3;

    setGrid(prev => {
      const newGrid = prev.map(row => row.map(cell => ({ ...cell })));

      for (let r = 0; r < newGrid.length; r++) {
        for (let c = 0; c < newGrid[r].length; c++) {
          const dist = Math.sqrt((r - hoverRow) ** 2 + (c - hoverCol) ** 2);
          if (dist <= radius && newGrid[r][c].original !== ' ') {
            if (!newGrid[r][c].isScrambled) {
              newGrid[r][c].char = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              newGrid[r][c].isScrambled = true;

              if (newGrid[r][c].scrambleTimer) {
                clearTimeout(newGrid[r][c].scrambleTimer!);
              }

              const timer = setTimeout(() => {
                setGrid(g => {
                  const restored = g.map(row => row.map(cell => ({ ...cell })));
                  if (restored[r] && restored[r][c]) {
                    restored[r][c].char = restored[r][c].original;
                    restored[r][c].isScrambled = false;
                    restored[r][c].scrambleTimer = null;
                  }
                  return restored;
                });
              }, 800);

              newGrid[r][c].scrambleTimer = timer;
            }
          }
        }
      }

      return newGrid;
    });
  }, [grid]);

  useEffect(() => {
    return () => {
      grid.forEach(row => {
        row.forEach(cell => {
          if (cell.scrambleTimer) {
            clearTimeout(cell.scrambleTimer!);
          }
        });
      });
    };
  }, [grid]);

  return (
    <div
      ref={gridRef}
      className="ascii-background"
      onMouseMove={handleMouseMove}
    >
      {grid.map((row, r) => (
        <div key={r} className="ascii-row">
          {row.map((cell, c) => (
            <span
              key={`${r}-${c}`}
              ref={el => {
                if (!charElementsRef.current[r]) charElementsRef.current[r] = [];
                charElementsRef.current[r][c] = el;
              }}
              className={cell.isScrambled ? 'scrambled' : ''}
            >
              {cell.char}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};
