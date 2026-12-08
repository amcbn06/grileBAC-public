#include <fstream>
#include <iostream>
using namespace std;

unsigned char a[1000005];

int main()
{
    ifstream f("bac.in");
    int c, x, n = 0;
    f >> c;
    while (f >> x) a[n++] = x;

    int best = 0;
    for (int i = 0; i < n; i++)            // i = inceputul secventei
    {
        int cnt = 0;
        for (int j = i; j < n; j++)        // j = sfarsitul secventei
        {
            if (a[j] == c) cnt++;
            if (cnt == 2 && j - i + 1 > best) best = j - i + 1;
            if (cnt > 2) break;
        }
    }
    cout << best;
    return 0;
}
