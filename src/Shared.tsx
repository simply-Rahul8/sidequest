// A shared or handed-off 10 (E41, E43): quest ids from the link, shown as plain cards with no profile behind them.
import { IST } from './format.ts'
import type { Quest } from './quest.ts'
import { QuestCard } from './QuestCard.tsx'

export function Shared({ quests, by, onOwn }: { quests: Quest[]; by: string; onOwn: () => void }) {
  return (
    <section className="list shared" aria-labelledby="shared-title">
      <header className="list-head">
        <div className="title-row">
          <h1 id="shared-title">{by ? `${by}'s 10 side quests` : 'A SideQuest 10'}</h1>
          <button type="button" className="secondary" onClick={onOwn}>Find your own 10</button>
        </div>
        <p>
          {quests.length
            ? 'These side quests were picked with SideQuest. Open one for its evidence, costs and first week.'
            : "None of the quests in this link are in the library any more."}
        </p>
      </header>
      <ol className="quests">
        {quests.map((q, i) => <QuestCard key={q.id} m={{ quest: q, score: 0, matched: [], stretch: false }} n={i + 1} region={IST ? 'IN' : 'global'} text="" />)}
      </ol>
    </section>
  )
}
