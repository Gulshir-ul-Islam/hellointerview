/**
 * Given a sorted array of integers nums, determine if there exists a pair of numbers that sum to a given target.
 * 
 * Naive appraoch would be to use two nested loops to check all possible pairs, resulting in O(n^2) time complexity.
 * 
 * Given the array is sorted, use two pointers technique. T.C - O(n), S.C - O(1)
 */

const twoSum = (nums, target) => {
    let left = 0;
    let right = nums.length - 1;

    while(left < right) {
        if(nums[left] + nums[right] === target) {
            return true;
        }
        if(nums[left] + nums[right] > target) {
            right--;
        }
        else{
            left++;
        }
    }
    return false;
}


let nums = [1,3,4,6,8,10,13]; target = 10;
console.log(twoSum(nums, target));

nums = [1,3,4,6,8,10,13], target = 6;
console.log(twoSum(nums, target));