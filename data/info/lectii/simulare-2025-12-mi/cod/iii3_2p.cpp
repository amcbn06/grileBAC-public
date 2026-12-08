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

    int best = 0, cnt = 0, i = 0;          // fereastra [i, j]
    for (int j = 0; j < n; j++)
    {
        if (a[j] == c) cnt++;
        while (cnt > 2)                    // prea multe aparitii: trage inceputul
        {
            if (a[i] == c) cnt--;
            i++;
        }
        if (cnt == 2 && j - i + 1 > best) best = j - i + 1;
    }
    cout << best;
    return 0;
}
