import './App.css';
import useApp from './hooks/useApp.tsx';

function App() {
  const { data, isError } = useApp();

  if (isError) {
    return <p className="text-red-500 text-4xl">Error fetching data</p>;
  }

  if (!data) {
    return <p>Loading...</p>;
  }

  // TODO: consider to make the table as reusable component
  return (
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>User ID</th>
          <th>Total Spent</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(data.groupedCart).map(([userId, spendingData], index) => (
          <tr key={userId}>
            <td>{index + 1}</td>
            <td>{userId}</td>
            <td>{spendingData.totalSpending}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default App;
