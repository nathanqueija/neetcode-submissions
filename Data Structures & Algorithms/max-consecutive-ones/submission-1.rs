impl Solution {
    pub fn find_max_consecutive_ones(nums: Vec<i32>) -> i32 {

        let mut max: i32 = 0;
        let mut current_run: i32 = 0;

        for &num in &nums {

            match num {
                0 => {
                    if current_run > max {
                        max = current_run;
                    }

                     current_run = 0;
                }
                1 => {
                    current_run += 1;
                }
                _ => {}
            }

        }

        max.max(current_run)




    }
}
