import importlib.util, unittest, copy, hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('nafar_render',ROOT/'src/render/render.py'); m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)

class RenderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.ep=ROOT/'episodes/0001';cls.inp=m.load(cls.ep/'input.json');cls.board=m.load(cls.ep/'storyboard.json')
        cls.assets={x:m.asset(x) for x in set([s['asset'] for s in cls.board['shots']]+[s['asset'] for s in cls.board['choiceLabels'].values()])}
    def test_initial_contract(self):m.validate(self.inp,self.board)
    def test_fake_initial_metrics_rejected(self):
        inp=copy.deepcopy(self.inp);inp['metrics']['followers']=1
        with self.assertRaises(ValueError):m.validate(inp,self.board)
    def test_wrong_choice_rejected(self):
        inp=copy.deepcopy(self.inp);inp['nextChoices']=['room','undefined']
        with self.assertRaises(ValueError):m.validate(inp,self.board)
    def test_timing_gap_rejected(self):
        board=copy.deepcopy(self.board);board['shots'][1]['start']+=.5
        with self.assertRaises(ValueError):m.validate(self.inp,board)
    def test_frames_native_and_deterministic(self):
        a=m.get_frame(6.5,self.board,self.inp,self.assets);b=m.get_frame(6.5,self.board,self.inp,self.assets)
        self.assertEqual(a.size,(1080,1920));self.assertEqual(hashlib.sha256(a.tobytes()).digest(),hashlib.sha256(b.tobytes()).digest())
    def test_camera_motion_and_choice_entrance(self):
        a=m.get_frame(4.2,self.board,self.inp,self.assets);b=m.get_frame(9.8,self.board,self.inp,self.assets)
        self.assertNotEqual(a.tobytes(),b.tobytes())
        a=m.get_frame(22.01,self.board,self.inp,self.assets);b=m.get_frame(23,self.board,self.inp,self.assets)
        self.assertNotEqual(a.tobytes(),b.tobytes())
    def test_fixture_overlay_changes_frame(self):
        inp=copy.deepcopy(self.inp);inp['mode']='fixture'
        self.assertNotEqual(m.get_frame(1.5,self.board,self.inp,self.assets).tobytes(),m.get_frame(1.5,self.board,inp,self.assets).tobytes())
    def test_asset_path_escape_rejected(self):
        with self.assertRaises(ValueError):m.asset('../NAFAR_SEFR_Profile.png')
if __name__=='__main__':unittest.main()
