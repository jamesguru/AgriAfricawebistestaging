"use client";
import Link from "next/link";
import { memo, useEffect, useState } from "react";
import { RouteSelect, UpdateBlogSkeleton, getPosts, removeTags } from "@/utils";
import { useRouter } from "next/navigation";

function UpdatesBlogs({ updateWrapperState }) {
  const [posts, setPosts] = useState([]);
  const [postStatus, setPostStatus] = useState(true);
  async function fetchPost() {
    try {
      const response = await getPosts({
        type: "NEWS",
        showIn: "HOME",
        limit: 4,
      });
      const shortContentLimit = response.shortContentLimit ?? 100;
      const data = response.data;
      const prepareResponse = data.map((p) => {
        return {
          postId: p.id,
          postTitle: p.title,
          postPath: `${RouteSelect.newsPr.page}/${p.slug}`,
          postDesc: removeTags(p.content).slice(0, shortContentLimit) + " ... ",
        };
      });
      setPosts([...prepareResponse]);
      // setPosts([]);
      setPostStatus(false);
      if (prepareResponse.length < 1) {
        updateWrapperState(false);
      }
    } catch (e) {
      console.log(e, "error");
    }
  }

  useEffect(() => {
    fetchPost();
  }, []);
  const router = useRouter();
  return (
    <>
      {posts.length > 0 ? (
        <div className="max-w-sm flex flex-col justify-start w-full items-start md:py-10 py-7 px-6 rounded-lg bg-jade-50/80 backdrop-blur-[2px] z-30">
          <h2 className="uppercase tracking-[1.5px]">Updates</h2>
          <div className="flex flex-col gap-4 md:mt-6 mt-3 max-h-[500px] overflow-y-auto">
            {postStatus ? (
              <UpdateBlogSkeleton />
            ) : (
              posts?.map((post, i) => (
                <>
                  <div
                    onClick={() => {
                      router.push(post?.postPath);
                    }}
                    key={post?.postPath + i}
                    className="cursor-pointer"
                  >
                    <div
                      key={post.postId}
                      className="flex gap-1.5 items-center p-6 rounded-lg bg-jade-60"
                    >
                      <div>
                        <h3 className="text-size-15 font-bold uppercase md:tracking-[1.5px] tracking-[1.2px]">
                          {post.postTitle}
                        </h3>
                        <div
                          className="text-sm font-normal mt-1.5"
                          dangerouslySetInnerHTML={{ __html: post.postDesc }}
                        ></div>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M9.29289 5.29289C9.68342 4.90237 10.3166 4.90237 10.7071 5.29289L16.7071 11.2929C17.0976 11.6834 17.0976 12.3166 16.7071 12.7071L10.7071 18.7071C10.3166 19.0976 9.68342 19.0976 9.29289 18.7071C8.90237 18.3166 8.90237 17.6834 9.29289 17.2929L14.5858 12L9.29289 6.70711C8.90237 6.31658 8.90237 5.68342 9.29289 5.29289Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                  </div>
                </>
              ))
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-[150px] lg:mt-[600px] xl:mt-[600px]"></div>
        </>
      )}
    </>
  );
}

export default memo(UpdatesBlogs);
