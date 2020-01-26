This project offers a small interactive stories based on a graph of photographs.

# Technical Design

The story is defined in `story.yaml`, a YAML file describing an object containing three fields:
- `Title`: the title of the story
- `Start`: the name of the starting scene
- `Scenes`: a sub-object with scene names mapped to scene descriptions.

Scene descriptions are object iwth the following fields:
- `Caption`: caption text (story text)
- `Choices`: a list of objects with `Text` (story text) and `Target` (name of destination scene)

Ending scenes are not explicitly marked, but they are the ones with no choices.

# Artistic Design

A  duckling must get back into the pond. The cautious attitude of the duckling is developed by the inclusion of choices that don't make a difference in the end. Caption and choice text is used to convey sound and motion that is not expressed via the images.

Here is the overall layout of the story (it may not perfectly reflect the structure of the playable story, but it is close):

![annotated image of the park from Google Maps showing major plot points and their connectivity](https://cdn.glitch.com/d567970d-e74d-4094-89ac-466e0d655de7%2Fdesign.png?v=1580066758994)


The scenario is based on the real-world location [Westlate Park](http://www.cityofsantacruz.com/government/city-departments/parks-recreation/parks-beaches-open-spaces/parks/westlake-park) ([3D aerial view in Google Maps](https://www.google.com/maps/@36.9765235,-122.0449898,68a,35y,180h,39.54t/data=!3m1!1e3)), however the imagery comes from January, a season in which no actual ducklings are present at the park.