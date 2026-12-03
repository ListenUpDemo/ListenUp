import TopicJourney from "../features/adventure/TopicJourney";

export default function Topics() {
  return (
    <div className="container page-content topic-journey-page">
      <div className="page-heading">
        <h1>Lộ trình bài luyện</h1>
        <p>Mỗi điểm dừng là một bài. Hoàn thành bài đang mở để đi tiếp.</p>
      </div>
      <TopicJourney />
    </div>
  );
}
