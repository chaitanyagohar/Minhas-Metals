import { ferrous, nonFerrous, tolerance } from '@/content/capabilities';

export function GradesTable() {
  return (
    <table className="spec-table">
      <caption className="sr-only">Materials and grades supplied by Minhas Metals</caption>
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
            <td>
              {g.grades.join(' · ')}
              {g.note && <span className="table-note">{g.note}</span>}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">General tolerance</th>
          <td>{tolerance.standard}</td>
          <td className="accent">{tolerance.range}</td>
        </tr>
      </tfoot>
    </table>
  );
}
