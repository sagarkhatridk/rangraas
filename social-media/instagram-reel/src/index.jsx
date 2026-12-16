import { Composition, registerRoot } from 'remotion'
import { Reel, REEL_DURATION } from './Reel'

function Root() {
  return (
    <Composition id="RangraasReel" component={Reel} durationInFrames={REEL_DURATION} fps={30} width={1080} height={1920} defaultProps={{ safe: false }} />
  )
}

registerRoot(Root)
