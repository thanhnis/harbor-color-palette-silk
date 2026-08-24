const PROJECT = "harbor-color-palette-silk";
const PROFILE = "0011";
function run(value = 'ready') {
  return { project: PROJECT, profile: PROFILE, value };
}
console.log(run());
