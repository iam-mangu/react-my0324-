function Book(props){
	return(
	<div>
<h2> 이 책의 제목은 {props.title} 입니다.</h2>
<p> 이 책의 저자는 {props.auhor}님 입니다.</p>
<p> 이 책은 {props.price}원 입니다.</p>
</div>
);
}

function GreetingCard({name, message}){
	return(
	<div>
<h3> {name}님께</h3>
<p> {message}</p>
</div>
);
}

function Button({text, color}) {
  return (
  <button style={{backgroundColor: color, color: "blue"}}>
    {text}
    </button>
  );
}

function VideoCard({titles, channel, views}) {
  return (
    <div>
      <h3>{titles}</h3>
      <p>{channel}</p>
      <p>조회수 : {views}</p>
    </div>
  );
}

function VideoList({videos}) {
  return (
  <div>
    {videos.map((videos, index) => (
      <VideoCard
      key={index}
      titles={videos.titles}
      views ={videos.views}
      />
    ))}
  </div>
  );
} 

function App() {
  const videos = [
    {
      titles: "리액트기초 강의",
      channel: "코딩채널",
      views: "10만"
    },
    {
      titles: "파이썬기초 강의",
      channel: "파이썬채널",
      views: "20만"
    }
  ]
  
  return(
    <div>
  <Book title = "파이썬" auhor = "김길동" price = {30000} />
  <Book title = "DB" auhor = "김가람" price = {20000} />
  <Book title = "IOT" auhor = "김아람" price = {10000} />
<hr/>
  <GreetingCard name = "민지" message="생일 축하해!" />
  <GreetingCard name = "철수" message="시험 화이팅!" />
  <GreetingCard name = "영희" message="오늘도 좋은 하루" />
<hr/>
  <Button text ="로그인"/>
  <Button text ="회원가입"/>
  <Button text ="삭제"/>
<hr/>
  <h1>📺추천 영상</h1>
  <VideoList videos = {videos} />
</div>
);
}
export default App;