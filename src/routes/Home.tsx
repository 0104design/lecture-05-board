import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import { Link } from "react-router";
import type { PostType } from "./Detail.tsx";

function Home() {
    // 초기값이 이미 true로 들어가기때문에 타입 스크리브 엔진이 자동으로 loading에 대해 boolean으로 고정시킴
    // loading니라는 state는 useState메소드를 통해 만ㄴ들어지는 것이기 때문에
    // iseState<만들어지는 대상의 타입>(초기값)으로 타입을 지정해 줄 수 있음.
    const [loading, setLoading] = useState<boolean>(true);

    // 초기값을 array로 해줘서 posts가 array가 됨 -> 그 배열안에 어떤 타입 요소가 들어올 지 타입스크립트는 모름 -> never[] 타입으로 강제
    // never[] => 배열은 배열인데 안에 결코 요소가 들어갈 수없는 상태

    // 앞으로 어떤 요소가 들어가는 배열인지를 지정해줘야함.
    const [posts, setPosts] = useState<PostType[]>([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then((json: PostType[]) => {
                setPosts(json);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
            });
    }, []);

    if (loading) {
        return <div className={styles.loading}> 데이터를 로드 중입니다</div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>커뮤니티 게시판</h1>
            <table className={styles.boardTable}>
                <thead>
                    <tr>
                        <th className={styles.idCell}>번허</th>
                        <th className={styles.titleCell}>제목</th>
                        <th>작성자 ID</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((value, index) => (
                        <tr key={index} className={styles.tableRow}>
                            <td className={styles.idCell}>{value.id}</td>
                            <td className={styles.titleCell}>
                                <Link to={`/${value.id}`} className={styles.link}>
                                    {value.title}
                                </Link>
                            </td>
                            <td style={{ textAlign: "center", color: "#666" }}>{value.userId}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Home;
