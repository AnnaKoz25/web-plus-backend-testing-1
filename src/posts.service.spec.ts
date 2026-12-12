import { Post, PostsService } from './posts.service';
import {describe, beforeEach, it, expect} from '@jest/globals'

describe('PostsService', () => {
  let postsService: PostsService;
  const post: Omit<Post, 'id' | 'date'> = {
    text: 'Mocked post',
  };

  beforeEach(async () => {
    postsService = new PostsService();

    postsService.create({ text: 'Some pre-existing post' });
  });

  it('should add a new post', () => {
    const created = postsService.create(post);
    expect(postsService.find(created.id)).toEqual(created)
  });

  it('should find a post', () => {
    const findPost = postsService.find('1');
    expect(findPost?.text).toEqual('Some pre-existing post') 
  });
});