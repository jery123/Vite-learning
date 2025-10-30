import {expect, test} from 'vitest'
import {sum} from './index'

test('add 1 and 5 and expect the sum to be 6', () => {
    // arrange
    const first = 1
    const second = 5

    // act
    const result = sum(first, second)

    // assert
    const expected = 6
    expect(result).toBe(expected)

})