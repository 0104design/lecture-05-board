import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import styles from "./Detail.module.css"

export type PostType = {
    userId: number;
    id: number;
    title: string;
    body: string;
};

function Detail() {
    /// 우리가 생각했을 때 미이 APP에서routing을 통해 /:id가 들어와야만 Detail이 뜨지 않나>
    // 그렇다면 당연히 id는 string
    // 이렇게 생각하는 이유는 우리가 전체프로그램 알고 있기 때문
    // // IDE, 그리고 타입스크립트 엔진은 "이 파일만 보고생각함"
    const { id } = useParams();
    const [loading, setLoading] = useState<boolean>(true);
    // 배열은 빈 배열을 해도 상관 없지만, 외냐하면, 애는 그 형태의 요소가 없을 뿐.
    // string[] : 빈 배열을 허용하지만, 그 안에 들어가는 요소ㅡ는 무조건 string
    // 객체는 {name: sting} 라고 썼다면, 무조건 이 모앵만 허용됨

    // 그리고, fetch되기 전 상태를 따져보면, 아직 테이처가 도착 X => null값이 초가값으로 논리적으로 맞음.
    const [post, setPost] = useState< PostType | null>(null);

    useEffect(() => {
        // useParams 가져온 id는 값이 없을 수 있름 ->타입이 string | undefined
        // 그래서 fry\tch를 실행시키기 전에 if를 통해 id겂이 없으면 뒤를 실행하지 말라고알려줘야 함.
        if (!id) return;
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res => res.json())
            .then((json: PostType) => {
                setPost(json)
                setLoading(false)
        })
        .catch(err => {
            console.log(err);
            setLoading(false);
        })
    }, [id]);

    if (loading) {
        return <div className={styles.loading}>본문을 불러오는 중입니다...</div>
    }

    // 에러처리
    // 1. 초ㅗ기상태 : loading : true, post : null
    //              -> 그럼 첫 번째 IF만 실행
    // 2. FETCH실행 된 이후 ->
    // 실패라면 , Loading은 false이고, post는 null이 됨.
    // 성공 이라면 : Loading은 false, post: PostType
    if (!post) {
        return <div className={styles.loading}>존재하지 않는 게시글입니다</div>
    }
    return <div className={styles.container}>
        <Link to={"/"} className={styles.backLink}>&larr; 목록으로 돌아가기</Link>

        <article className={styles.article}>
            <h1 className={styles.title}>{post.title}</h1>
            <div className={styles.meta}>
                <span>게시물 번호: {post.id}</span>
                <span>|</span>
                <span>작성자 : {post.userId}</span>
            </div>
            <div className={styles.body}>{post.body}</div>

        </article>
    </div>;
}

export default Detail;