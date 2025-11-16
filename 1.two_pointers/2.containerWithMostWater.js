/**
 * Given an integer input array heights representing the heights of vertical lines, 
 * write a function that returns the maximum area of water that can be contained by two of the lines (and the x-axis). 
 * The function should take in an array of integers and return an integer.
 * 
 * heights = [3, 4, 1, 2, 2, 4, 1, 3, 2]
 * output - 21
 * element 3 (indexed at 0) and element 3 (indexed at 7) so length is 7 and height is 3 therefore area is 7 * 3 = 21
 * 
 * Naive approach - go through array with every combination i.e two loops - O(n^2)
 */

const maxArea = (heights) => {
    let left = 0;
    let right = heights.length - 1;
    let maxArea = 0;

    while(left < right) {
        let width = right - left;
        let height = Math.min(heights[right], heights[left]);

        let currentArea = width * height;
        maxArea = Math.max(maxArea, currentArea);

        if(height[right] < height[left]) {
            right--;
        }
        else {
            left++;
        }
    }
}

const heights = [3, 4, 1, 2, 2, 4, 1, 3, 2];
console.log(maxArea(heights));