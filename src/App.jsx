import { useState, useEffect } from 'react';
import Input from './components/Input';
import Button from './components/Button';

// Grade Calculation Helper
// GGSIPU Grading System Helper
const getGradeInfo = (marks) => {
  const m = parseFloat(marks);
  if (isNaN(m)) return { point: 0, grade: '-' };

  if (m >= 90) return { point: 10, grade: 'O' };
  if (m >= 75) return { point: 9, grade: 'A+' };
  if (m >= 65) return { point: 8, grade: 'A' };
  if (m >= 55) return { point: 7, grade: 'B+' };
  if (m >= 50) return { point: 6, grade: 'B' };
  if (m >= 45) return { point: 5, grade: 'C' };
  if (m >= 40) return { point: 4, grade: 'P' };
  return { point: 0, grade: 'F' };
};

function App() {
  const [numSubjects, setNumSubjects] = useState(5);
  const [rows, setRows] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Initialize rows based on numSubjects
  useEffect(() => {
    setRows(prevRows => {
      const newRows = [...prevRows];
      if (newRows.length < numSubjects) {
        // Add more
        for (let i = newRows.length; i < numSubjects; i++) {
          newRows.push({ id: i, marks: '', credits: '' });
        }
      } else if (newRows.length > numSubjects) {
        // Trim
        return newRows.slice(0, numSubjects);
      }
      return newRows;
    });
  }, [numSubjects]);

  const handleInputChange = (index, field, value) => {
    setRows(prev => {
      const newRows = [...prev];
      newRows[index] = { ...newRows[index], [field]: value };
      return newRows;
    });
    // Clear error/result on change
    if (result) setResult(null);
    if (error) setError('');
  };

  const clearAll = () => {
    setRows(Array(numSubjects).fill().map((_, i) => ({ id: i, marks: '', credits: '' })));
    setResult(null);
    setError('');
  };

  const calculateCGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;
    let hasError = false;

    for (let i = 0; i < rows.length; i++) {
      const { marks, credits } = rows[i];
      if (!marks || !credits) {
        setError(`Please fill in all fields (Row ${i + 1})`);
        hasError = true;
        break;
      }

      const c = parseFloat(credits);
      if (isNaN(c) || c <= 0) {
        setError(`Invalid credit at Row ${i + 1}`);
        hasError = true;
        break;
      }

      const { point: gp } = getGradeInfo(marks);
      totalPoints += (gp * c);
      totalCredits += c;
    }

    if (!hasError) {
      if (totalCredits === 0) {
        setResult(0);
      } else {
        const cgpa = totalPoints / totalCredits;
        setResult(cgpa.toFixed(2));
      }
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <h1 className="title">GGSIPU CGPA Calculator</h1>

      <div className="card fade-in">
        {/* Header Control */}
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <label style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Number of Subjects:</label>
          <select
            value={numSubjects}
            onChange={(e) => setNumSubjects(parseInt(e.target.value))}
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius)',
              backgroundColor: 'var(--bg-input)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {Array.from({ length: 15 }, (_, i) => i + 1).map(num => (
              <option key={num} value={num}>{num} Subjects</option>
            ))}
          </select>
        </div>

        {/* Rows */}
        <div style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '0.5rem', marginBottom: '1.5rem' }}>
          <div className="row" style={{ fontWeight: 'bold', color: 'var(--accent)', fontSize: '0.9rem' }}>
            <div style={{ width: '40px' }}>#</div>
            <div style={{ flex: 1 }}>Marks (0-100)</div>
            <div style={{ width: '60px', textAlign: 'center' }}>Grade</div>
            <div style={{ flex: 1 }}>Credits</div>
          </div>

          {rows.map((row, index) => (
            <div key={index} className="row fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
              <div style={{ width: '40px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{index + 1}</div>
              <div style={{ flex: 1 }}>
                <Input
                  type="number"
                  placeholder="Marks"
                  value={row.marks}
                  onChange={(e) => handleInputChange(index, 'marks', e.target.value)}
                />
              </div>
              <div style={{ width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                {getGradeInfo(row.marks).grade}
              </div>
              <div style={{ flex: 1 }}>
                <Input
                  type="number"
                  placeholder="Credits"
                  value={row.credits}
                  onChange={(e) => handleInputChange(index, 'credits', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <Button onClick={calculateCGPA} style={{ flex: 1 }}>
            Calculate CGPA
          </Button>
          <Button variant="secondary" onClick={clearAll} style={{ flex: 1 }}>
            Clear Form
          </Button>
        </div>

        {/* Result Area */}
        {error && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: 'rgba(153, 27, 27, 0.2)',
            border: '1px solid var(--danger)',
            borderRadius: 'var(--radius)',
            color: '#fca5a5',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {result !== null && !error && (
          <div className="fade-in" style={{
            marginTop: '2rem',
            textAlign: 'center',
            padding: '2rem',
            background: 'linear-gradient(145deg, var(--bg-surface), #000)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--accent)'
          }}>
            <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Your CGPA is</div>
            <div style={{
              fontSize: '4rem',
              fontWeight: 800,
              color: 'var(--accent)',
              textShadow: '0 0 20px rgba(212, 175, 55, 0.3)'
            }}>
              {result}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
