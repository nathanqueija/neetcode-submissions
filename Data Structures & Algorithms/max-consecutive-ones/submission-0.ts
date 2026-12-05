class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let maxSum = 0;
        let sum = 0;

        for(let i=0; i< nums.length; i++){
            if(nums[i] === 1) {
                sum +=1
                maxSum = Math.max(maxSum, sum)
            }else{
                
                sum = 0;
            }

        }

        return maxSum;
    }
}
