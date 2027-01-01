import unittest

from retrieval import cosine, rrf_fuse


class TestRetrieval(unittest.TestCase):
    def test_cosine(self) -> None:
        self.assertAlmostEqual(cosine([1.0, 0.0], [1.0, 0.0]), 1.0)
        self.assertAlmostEqual(cosine([1.0, 0.0], [0.0, 1.0]), 0.0)
        self.assertEqual(cosine([0.0, 0.0], [1.0, 0.0]), 0.0)

    def test_rrf_prefers_items_in_both_rankings(self) -> None:
        fused = rrf_fuse([["a", "b", "c"], ["b", "a", "d"]], limit=3, k=60)
        self.assertEqual(set(fused[:2]), {"a", "b"})
        self.assertEqual(len(fused), 3)

    def test_rrf_respects_limit(self) -> None:
        self.assertEqual(rrf_fuse([["a", "b", "c"]], limit=2, k=60), ["a", "b"])


if __name__ == "__main__":
    unittest.main()
