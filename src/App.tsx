import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "./app/store";
import { createSession } from "./features/session/sessionSlice";
import { addPlayer } from "./features/players/playersSlice";

const Container = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(4)};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
  font-size: 1.2rem;
`;

export default function App() {
  const dispatch = useAppDispatch();
  const session = useAppSelector((state) => state.session);
  const players = useAppSelector((state) => state.players.list);
  return (
    <Container>
      <Title>🎮 Game Hub</Title>
      <p>Bienvenue dans la plateforme de mini-jeux !</p>
      <div style={{ textAlign: "center" }}>
        <h1>🎮 Game Hub</h1>

        <button onClick={() => dispatch(createSession())}>
          Créer une session
        </button>
        <p>Code session : {session.code ?? "—"}</p>

        <button onClick={() => dispatch(addPlayer({ name: "Alice" }))}>
          Ajouter Alice
        </button>
        <button onClick={() => dispatch(addPlayer({ name: "Bob" }))}>
          Ajouter Bob
        </button>

        <ul>
          {players.map((p) => (
            <li key={p.id}>{p.name}</li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
