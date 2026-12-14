import { ferrous, nonFerrous } from '@/content/capabilities';

export function GradesTable() {
  return (
    <div className="table-wrap">
      <table className="spec-table">
        <caption className="sr-only">Metals and grades poured by Minhas Metals</caption>
        <thead>
          <tr>
            <th scope="col">Material</th>
            <th scope="col">Standard</th>
            <th scope="col">Grades</th>
          </tr>
        </thead>
        <tbody>
          {[...ferrous, ...nonFerrous].map((g) => (
            <tr key={g.family}>
              <th scope="row">{g.family}</th>
              <td>{g.standard ?? 'To drawing'}</td>
              <td>{g.grades.join(', ')}{g.note && <span className="table-note">{g.note}</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
